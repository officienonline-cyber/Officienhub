// Run with: node --test tests/lead.test.ts
// Resend, Supabase and Turnstile all go through global fetch, which is replaced
// below, so nothing here can reach a real service.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { afterEach, beforeEach, describe, it } from "node:test";

// api/lead.ts imports "leadSchema.js" for Vercel; on disk the file is .ts.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const isLocalJs =
      /^\.{1,2}\/.*\.js$/.test(specifier) &&
      context.parentURL?.includes("/api/") === true &&
      !context.parentURL.includes("/node_modules/");
    return nextResolve(
      isLocalJs ? specifier.replace(/\.js$/, ".ts") : specifier,
      context
    );
  },
});

const { default: handler } = await import("../api/lead.ts");

const ENV_KEYS = [
  "RESEND_API_KEY",
  "LEAD_FROM_EMAIL",
  "LEAD_NOTIFY_EMAIL",
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "TURNSTILE_SECRET_KEY",
];

const validLead = {
  fullName: "Test Visitor",
  businessName: "Test Shop",
  email: "visitor@example.com",
  phone: "+91 90000 00000",
  industry: "Other",
  services: ["AI Agents"],
  projectDetails: "Line one\n<b>Line two</b>",
};

type Mode = "ok" | "reject" | "throw";
let modes: { resend: Mode; supabase: Mode; turnstile: boolean };
let calls: { service: string; body: string }[];
let logs: string[];
let ipCounter = 0;

const realFetch = globalThis.fetch;
const realConsole = { warn: console.warn, error: console.error };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

beforeEach(() => {
  for (const key of ENV_KEYS) delete process.env[key];
  modes = { resend: "ok", supabase: "ok", turnstile: true };
  calls = [];
  logs = [];
  const capture = (...args: unknown[]) => {
    logs.push(args.map(String).join(" "));
  };
  console.warn = capture;
  console.error = capture;

  globalThis.fetch = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    const body = String(init?.body ?? "");
    const { hostname } = new URL(url);
    if (hostname === "api.resend.com") {
      calls.push({ service: "resend", body });
      if (modes.resend === "throw") throw new TypeError("visitor@example.com");
      return modes.resend === "ok"
        ? json(200, { id: "email_1" })
        : json(403, {
            statusCode: 403,
            name: "validation_error",
            message: "rejected visitor@example.com",
          });
    }
    if (hostname === "db.test") {
      calls.push({ service: "supabase", body });
      if (modes.supabase === "throw") throw new TypeError("visitor@example.com");
      return modes.supabase === "ok"
        ? new Response(null, { status: 201 })
        : json(400, { code: "23502", message: "visitor@example.com" });
    }
    if (hostname === "challenges.cloudflare.com") {
      calls.push({ service: "turnstile", body });
      return json(200, { success: modes.turnstile });
    }
    throw new Error(`Unexpected network call to ${hostname}`);
  };
});

afterEach(() => {
  globalThis.fetch = realFetch;
  Object.assign(console, realConsole);
  // Whatever happened, the visitor's details must not reach the logs.
  assert.doesNotMatch(logs.join("\n"), /visitor@example|Test Visitor|90000/);
});

const useResend = () => {
  process.env.RESEND_API_KEY = "re_test_only";
};
const useSupabase = () => {
  process.env.SUPABASE_URL = "https://db.test";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-only";
};

async function post(
  body: unknown,
  { method = "POST", ip = `10.0.0.${++ipCounter}` } = {}
) {
  const result = { status: 0, body: {} as Record<string, unknown> };
  const res = {
    setHeader: () => res,
    status(code: number) {
      result.status = code;
      return res;
    },
    json(payload: Record<string, unknown>) {
      result.body = payload;
      return res;
    },
  };
  const req = { method, headers: { "x-forwarded-for": ip }, body };
  await handler(req as never, res as never);
  return result;
}

const sentTo = (service: string) => calls.filter((c) => c.service === service);
const sentEmail = () => {
  assert.equal(sentTo("resend").length, 1);
  return JSON.parse(sentTo("resend")[0].body);
};

describe("lead delivery", () => {
  it("succeeds with email only and uses the default inbox and sender", async () => {
    useResend();
    const res = await post(validLead);
    assert.deepEqual(res, { status: 200, body: { ok: true } });
    const email = sentEmail();
    assert.deepEqual(email.to, ["officien.online@gmail.com"]);
    assert.equal(email.from, "Officien Hub <onboarding@resend.dev>");
    assert.equal(email.reply_to, "visitor@example.com");
    assert.match(email.html, /&lt;b&gt;Line two&lt;\/b&gt;/);
    assert.equal(sentTo("supabase").length, 0);
  });

  it("honours LEAD_NOTIFY_EMAIL and LEAD_FROM_EMAIL", async () => {
    useResend();
    process.env.LEAD_NOTIFY_EMAIL = "a@example.com, b@example.com";
    process.env.LEAD_FROM_EMAIL = "Leads <leads@example.com>";
    await post(validLead);
    const email = sentEmail();
    assert.deepEqual(email.to, ["a@example.com", "b@example.com"]);
    assert.equal(email.from, "Leads <leads@example.com>");
  });

  it("succeeds with storage only", async () => {
    useSupabase();
    const res = await post(validLead);
    assert.deepEqual(res, { status: 200, body: { ok: true } });
    assert.equal(JSON.parse(sentTo("supabase")[0].body).full_name, "Test Visitor");
    assert.equal(sentTo("resend").length, 0);
  });

  it("succeeds when one of the two fails", async () => {
    useResend();
    useSupabase();
    modes.resend = "reject";
    assert.equal((await post(validLead)).status, 200);
    modes = { ...modes, resend: "ok", supabase: "reject" };
    assert.equal((await post(validLead)).status, 200);
  });

  for (const mode of ["reject", "throw"] as const) {
    it(`returns the generic 500 when both ${mode}`, async () => {
      useResend();
      useSupabase();
      modes.resend = mode;
      modes.supabase = mode;
      const res = await post(validLead);
      assert.equal(res.status, 500);
      assert.equal(res.body.ok, false);
      assert.match(String(res.body.error), /couldn't send your enquiry/);
      assert.ok(sentTo("resend").length > 0);
      assert.ok(sentTo("supabase").length > 0);
      assert.ok(logs.length > 0);
    });
  }

  it("returns 500 when neither service is configured", async () => {
    const res = await post(validLead);
    assert.equal(res.status, 500);
    assert.equal(res.body.ok, false);
    assert.equal(calls.length, 0);
  });

  it("keeps the subject on one line", async () => {
    useResend();
    await post({
      ...validLead,
      fullName: "Test\r\nBcc: other@example.com",
      businessName: "Shop\nTwo",
    });
    assert.equal(
      sentEmail().subject,
      "New Lead: Test Bcc: other@example.com (Shop Two)"
    );
  });
});

describe("lead protection", () => {
  it("accepts honeypot submissions silently without delivering them", async () => {
    useResend();
    useSupabase();
    const res = await post({ ...validLead, honeypot: "https://spam.test" });
    assert.deepEqual(res, { status: 200, body: { ok: true } });
    assert.equal(calls.length, 0);
  });

  it("rejects an invalid payload with field errors", async () => {
    useResend();
    const res = await post({ ...validLead, email: "nope", services: [] });
    assert.equal(res.status, 400);
    assert.deepEqual(
      Object.keys(res.body.fieldErrors as object).sort(),
      ["email", "services"]
    );
    assert.equal((await post("{not json")).status, 400);
    assert.equal(calls.length, 0);
  });

  it("rejects instant submissions but allows a visitor whose clock is ahead", async () => {
    useResend();
    const instant = await post({ ...validLead, formStartedAt: Date.now() - 500 });
    assert.equal(instant.status, 400);
    assert.equal(calls.length, 0);
    const ahead = await post({ ...validLead, formStartedAt: Date.now() + 60_000 });
    assert.equal(ahead.status, 200);
  });

  it("limits repeat submissions from one address", async () => {
    useResend();
    const ip = "192.0.2.1";
    for (let i = 0; i < 5; i += 1) {
      assert.equal((await post(validLead, { ip })).status, 200);
    }
    assert.equal((await post(validLead, { ip })).status, 429);
  });

  it("requires a passing Turnstile check when configured", async () => {
    useResend();
    process.env.TURNSTILE_SECRET_KEY = "test-only";
    assert.equal((await post(validLead)).status, 400);
    modes.turnstile = false;
    assert.equal((await post({ ...validLead, turnstileToken: "t" })).status, 400);
    assert.equal(sentTo("resend").length, 0);
    modes.turnstile = true;
    assert.equal((await post({ ...validLead, turnstileToken: "t" })).status, 200);
  });

  it("only accepts POST", async () => {
    assert.equal((await post(validLead, { method: "GET" })).status, 405);
  });
});
