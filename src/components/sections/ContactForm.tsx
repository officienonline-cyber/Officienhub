import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, X } from "lucide-react";
import { siteConfig } from "../../config/site";
import { contactContent } from "../../content";
import { trackEvent } from "../../lib/analytics";
import { cn } from "../../lib/cn";
import {
  INDUSTRY_OPTIONS,
  SERVICE_OPTIONS,
  leadSchema,
  type LeadInput,
} from "../../lib/leadSchema";
import { getUtmParams } from "../../lib/utm";
import { buildLeadFallbackWhatsAppUrl } from "../../lib/whatsapp";
import { Button } from "../ui";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "dark" | "light" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset?: (widgetId?: string) => void;
      remove?: (widgetId: string) => void;
    };
  }
}

export interface ContactFormProps {
  idPrefix?: string;
  selectedPackage?: string;
  preselectedService?: string;
  /** Changes on every choice, so picking the same service twice still counts. */
  selectionCount?: number;
  onClearPackage?: () => void;
  compact?: boolean;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_VALUES: LeadInput = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  websiteOrInstagram: "",
  industry: "",
  services: [],
  packageInterest: "",
  projectDetails: "",
  honeypot: "",
  turnstileToken: "",
};

/** Visual order of the fields, used to find the first one with an error. */
const FIELD_ORDER = [
  "fullName",
  "businessName",
  "email",
  "phone",
  "websiteOrInstagram",
  "industry",
  "services",
  "projectDetails",
] as const;

// Some mail apps ignore links longer than about 2,000 characters.
const MAX_MAILTO_LENGTH = 1900;

/** Email link carrying everything the visitor typed, for when the form can't send. */
function buildLeadMailto(lead: LeadInput): string {
  const facts = [
    ["Name", lead.fullName],
    ["Business", lead.businessName],
    ["Email", lead.email],
    ["Phone / WhatsApp", lead.phone],
    ["Website / Instagram", lead.websiteOrInstagram],
    ["Industry", lead.industry],
    ["Services", lead.services.join(", ")],
    ["Plan", lead.packageInterest],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\r\n");

  const build = (details: string) =>
    `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      "Project enquiry"
    )}&body=${encodeURIComponent(
      details ? `${facts}\r\n\r\nProject details:\r\n${details}` : facts
    )}`;

  // Split by character so a shortened message never cuts an emoji in half.
  const characters = Array.from(lead.projectDetails?.trim() ?? "");
  const full = build(characters.join(""));
  if (full.length <= MAX_MAILTO_LENGTH) return full;

  const note = "... [shortened, please paste the rest]";
  let low = 0;
  let high = characters.length;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    const attempt = build(characters.slice(0, middle).join("") + note);
    if (attempt.length <= MAX_MAILTO_LENGTH) low = middle;
    else high = middle - 1;
  }
  return build(characters.slice(0, low).join("") + note);
}

const LABEL_CLASS = "mb-2 block font-display text-sm font-semibold text-offwhite";

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-lime">
      {" "}
      *
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-red-300">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
        {required && <RequiredMark />}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function ContactForm({
  idPrefix = "contact",
  selectedPackage,
  preselectedService,
  selectionCount = 0,
  onClearPackage,
  compact = false,
}: ContactFormProps) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submittedSnapshot, setSubmittedSnapshot] =
    useState<Partial<LeadInput> | null>(null);
  const formStartedAtRef = useRef<number>(Date.now());
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const successRef = useRef<HTMLHeadingElement>(null);
  const autoServiceRef = useRef<string | null>(null);
  const appliedRef = useRef<{
    count?: number; service?: string; plan?: string }>({});
  const prefersReducedMotion = useReducedMotion();

  const surfaceClass = compact ? "bg-white/[0.05]" : "bg-charcoal";
  // 16px text on phones stops iOS zooming in when a field is focused.
  const inputClass = (hasError: boolean) =>
    cn(
      "min-h-12 w-full rounded-xl border px-4 py-3 text-base text-offwhite placeholder:text-muted transition-colors duration-150 sm:text-sm",
      "hover:border-white/40 focus:border-lime focus:outline-2 focus:outline-offset-2 focus:outline-lime",
      surfaceClass,
      hasError ? "border-red-400" : "border-white/20"
    );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onBlur",
    shouldFocusError: false, // handled in onInvalid, which also covers the service buttons
    defaultValues: { ...EMPTY_VALUES, packageInterest: selectedPackage ?? "" },
  });

  const values = watch();
  const selectedServices = values.services ?? [];
  const activePackage = values.packageInterest ?? "";
  const projectDetailsValue = values.projectDetails ?? "";

  const startNewForm = () => {
    reset(EMPTY_VALUES);
    autoServiceRef.current = null;
    formStartedAtRef.current = Date.now();
    setErrorMessage("");
    setSubmittedSnapshot(null);
    setStatus("idle");
  };

  // Apply the plan or service chosen elsewhere on the page. A later choice
  // replaces the service added for the earlier one, never one the visitor picked.
  // Runs on every render; appliedRef makes it act only when the choice is new.
  useEffect(() => {
    const previous = appliedRef.current;
    appliedRef.current = {
      service: preselectedService,
      plan: selectedPackage,
      count: selectionCount,
    };
    const planChanged = previous.plan !== selectedPackage;
    const choiceMade =
      (planChanged && Boolean(selectedPackage)) ||
      previous.service !== preselectedService ||
      previous.count !== selectionCount;

    if (choiceMade && status === "success") {
      startNewForm();
    }
    if (planChanged || choiceMade) {
      setValue("packageInterest", selectedPackage ?? "");
    }
    if (!choiceMade || !preselectedService) {
      return;
    }

    const current = getValues("services") ?? [];
    const kept = current.filter((item) => item !== autoServiceRef.current);
    if (kept.includes(preselectedService)) {
      autoServiceRef.current = null;
      setValue("services", kept, { shouldValidate: true });
    } else {
      autoServiceRef.current = preselectedService;
      setValue("services", [...kept, preselectedService], {
        shouldValidate: true,
      });
    }
  });

  // The submit button is gone once the form is sent, so move focus to the result.
  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus({ preventScroll: true });
      successRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [status, prefersReducedMotion]);

  // Load Cloudflare Turnstile only when a site key is configured.
  useEffect(() => {
    const siteKey = siteConfig.turnstileSiteKey.trim();
    if (!siteKey || status === "success") {
      return;
    }

    let cancelled = false;
    const scriptId = "cf-turnstile-script";

    const mountWidget = () => {
      if (
        cancelled ||
        !turnstileContainerRef.current ||
        !window.turnstile ||
        turnstileWidgetIdRef.current
      ) {
        return;
      }

      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: siteKey,
          theme: "dark",
          callback: (token: string) => {
            setValue("turnstileToken", token);
          },
          "expired-callback": () => {
            setValue("turnstileToken", "");
          },
          "error-callback": () => {
            setValue("turnstileToken", "");
          },
        }
      );
    };

    const existingScript = document.getElementById(
      scriptId
    ) as HTMLScriptElement | null;
    let attachedScript: HTMLScriptElement | null = null;

    if (window.turnstile) {
      mountWidget();
    } else if (existingScript) {
      attachedScript = existingScript;
      existingScript.addEventListener("load", mountWidget);
    } else {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      attachedScript = script;
      script.addEventListener("load", mountWidget);
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (attachedScript) {
        attachedScript.removeEventListener("load", mountWidget);
      }
      if (turnstileWidgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [setValue, status]);

  const toggleService = (service: string) => {
    // From here on this service is the visitor's own choice.
    if (autoServiceRef.current === service) {
      autoServiceRef.current = null;
    }
    const current = getValues("services") ?? [];
    const next = current.includes(service)
      ? current.filter((item) => item !== service)
      : [...current, service];
    setValue("services", next, { shouldValidate: true, shouldDirty: true });
  };

  const handleClearPackage = () => {
    setValue("packageInterest", "");
    onClearPackage?.();
  };

  const handleResetInquiry = () => {
    startNewForm();
    onClearPackage?.();
  };

  const onInvalid = (fieldErrors: FieldErrors<LeadInput>) => {
    const first = FIELD_ORDER.find((name) => fieldErrors[name]);
    const el = first && document.getElementById(`${idPrefix}-${first}`);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const onSubmit = async (data: LeadInput) => {
    setStatus("submitting");
    setErrorMessage("");

    const payload: LeadInput = {
      ...data,
      sourcePage: `${window.location.pathname}${window.location.search}`,
      utm: getUtmParams(),
      formStartedAt: formStartedAtRef.current,
    };

    try {
      let response: Response;
      try {
        response = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // The browser's own wording ("Failed to fetch") means nothing to a visitor.
        throw new Error(
          "We couldn't reach our server. Check your connection and try again."
        );
      }

      let body: { ok?: boolean; error?: string } | null = null;
      try {
        body = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        body = null;
      }

      if (!response.ok || !body?.ok) {
        throw new Error(body?.error || contactContent.errorMessage);
      }

      setSubmittedSnapshot(payload);
      setStatus("success");
      trackEvent("Lead", {
        industry: payload.industry,
        services: payload.services.join(", "),
        packageInterest: payload.packageInterest || "custom",
      });
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : contactContent.errorMessage;
      setErrorMessage(message);
      setStatus("error");

      if (turnstileWidgetIdRef.current && window.turnstile?.reset) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
        setValue("turnstileToken", "");
      }
    }
  };

  const fallbackWhatsAppUrl = buildLeadFallbackWhatsAppUrl(
    submittedSnapshot ?? values
  );
  const swap = {
    initial: prefersReducedMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  } as const;

  if (status === "success") {
    return (
      <motion.div key="success" {...swap} className="py-8 sm:py-12">
        <Check className="h-12 w-12 text-lime" strokeWidth={2.5} aria-hidden="true" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-5 font-display text-3xl font-bold tracking-tight text-offwhite focus:outline-none sm:text-4xl"
        >
          {contactContent.successTitle}
        </h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
          {contactContent.successMessage}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {fallbackWhatsAppUrl && (
            <Button
              variant="primary"
              size="md"
              href={fallbackWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11"
              onClick={() =>
                trackEvent("Contact", { source: "contact_success_whatsapp" })
              }
            >
              Follow up on WhatsApp
            </Button>
          )}
          <Button
            variant="secondary"
            size="md"
            className="min-h-11"
            onClick={handleResetInquiry}
          >
            Send another enquiry
          </Button>
        </div>
      </motion.div>
    );
  }

  const describedBy = (name: (typeof FIELD_ORDER)[number]) =>
    errors[name] ? `${idPrefix}-${name}-error` : undefined;
  const inputProps = (name: (typeof FIELD_ORDER)[number]) => ({
    id: `${idPrefix}-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": describedBy(name),
    className: inputClass(Boolean(errors[name])),
    ...register(name),
  });
  const fallbackLinkClass =
    "stretch inline-flex min-h-11 items-center rounded-full [--line:rgb(255_255_255/0.25)] px-5 font-display text-sm font-semibold text-offwhite transition-colors hover:[--line:var(--color-lime)] hover:text-lime";

  return (
    <motion.form
      key="form"
      // The first render must stay visible even if no animation runs.
      initial={false}
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
      aria-busy={status === "submitting"}
      className={compact ? "space-y-5" : "space-y-7"}
    >
      {activePackage && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-lime/40 bg-lime/10 py-1 pl-4 pr-1">
          <p className="text-sm text-offwhite">
            Selected plan:{" "}
            <strong className="font-display font-semibold text-lime">
              {activePackage}
            </strong>
          </p>
          <button
            type="button"
            onClick={handleClearPackage}
            aria-label={`Remove selected plan, ${activePackage}`}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/10 hover:text-offwhite"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Honeypot for spam bots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${idPrefix}-company-website`}>
          Leave this field empty
        </label>
        <input
          id={`${idPrefix}-company-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id={`${idPrefix}-fullName`}
          label="Full name"
          required
          error={errors.fullName?.message}
        >
          <input
            type="text"
            autoComplete="name"
            aria-required="true"
            {...inputProps("fullName")}
          />
        </Field>

        <Field
          id={`${idPrefix}-businessName`}
          label="Business or brand name"
          error={errors.businessName?.message}
        >
          <input
            type="text"
            autoComplete="organization"
            {...inputProps("businessName")}
          />
        </Field>

        <Field
          id={`${idPrefix}-email`}
          label="Email address"
          required
          error={errors.email?.message}
        >
          <input
            type="email"
            autoComplete="email"
            placeholder="you@brand.com"
            aria-required="true"
            {...inputProps("email")}
          />
        </Field>

        <Field
          id={`${idPrefix}-phone`}
          label="Phone or WhatsApp"
          required
          error={errors.phone?.message}
        >
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-required="true"
            {...inputProps("phone")}
          />
        </Field>

        <Field
          id={`${idPrefix}-websiteOrInstagram`}
          label="Website or Instagram"
          error={errors.websiteOrInstagram?.message}
        >
          <input
            type="text"
            placeholder="@yourbrand"
            autoCapitalize="none"
            {...inputProps("websiteOrInstagram")}
          />
        </Field>

        <Field
          id={`${idPrefix}-industry`}
          label="Industry"
          required
          error={errors.industry?.message}
        >
          <select aria-required="true" {...inputProps("industry")}>
            <option value="" className="bg-charcoal text-muted">
              Select your industry
            </option>
            {INDUSTRY_OPTIONS.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-charcoal text-offwhite"
              >
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset aria-describedby={describedBy("services")}>
        <legend className={LABEL_CLASS}>
          Which services do you need?
          <RequiredMark />
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((service, index) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={service}
                id={index === 0 ? `${idPrefix}-services` : undefined}
                type="button"
                aria-pressed={isSelected}
                aria-describedby={index === 0 ? describedBy("services") : undefined}
                onClick={() => toggleService(service)}
                className={cn(
                  "stretch inline-flex min-h-11 cursor-pointer items-center rounded-xl px-4 text-sm font-medium transition-colors duration-150",
                  isSelected
                    ? "[--fill:var(--color-lime)] text-charcoal"
                    : cn(
                        "text-offwhite [--fill:var(--color-charcoal)]",
                        errors.services
                          ? "[--line:#f87171]"
                          : "[--line:rgb(255_255_255/0.2)] hover:[--line:rgb(255_255_255/0.4)]"
                      )
                )}
              >
                {service}
              </button>
            );
          })}
        </div>
        <FieldError
          id={`${idPrefix}-services-error`}
          message={errors.services?.message}
        />
      </fieldset>

      <Field
        id={`${idPrefix}-projectDetails`}
        label="Project details and goals"
        error={errors.projectDetails?.message}
      >
        <textarea
          rows={compact ? 3 : 4}
          maxLength={2000}
          placeholder="Your brand, audience, timeline or what you want to automate"
          {...inputProps("projectDetails")}
        />
        {projectDetailsValue.length > 1500 && (
          <p className="mt-1.5 text-right text-xs tabular-nums text-muted">
            {2000 - projectDetailsValue.length} characters left
          </p>
        )}
      </Field>

      {siteConfig.turnstileSiteKey.trim().length > 0 && (
        <div ref={turnstileContainerRef} className="min-h-[65px]" />
      )}

      {/* Beside the submit button, so it is on screen when sending fails. */}
      <AnimatePresence initial={false}>
        {status === "error" && (
          <motion.div
            {...swap}
            role="alert"
            className="rounded-xl border border-red-400/50 bg-red-500/10 p-5"
          >
            <p className="font-display text-lg font-semibold text-offwhite">
              {contactContent.errorTitle}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-100">
              {errorMessage || contactContent.errorMessage}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-100">
              Your answers are still here. You can also send them another way:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={buildLeadMailto(values)}
                onClick={() =>
                  trackEvent("Contact", { source: "contact_error_email_fallback" })
                }
                className={fallbackLinkClass}
              >
                Email my answers
              </a>
              {fallbackWhatsAppUrl && (
                <a
                  href={fallbackWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("Contact", {
                      source: "contact_error_whatsapp_fallback",
                    })
                  }
                  className={fallbackLinkClass}
                >
                  Send on WhatsApp
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        variant="primary"
        size={compact ? "md" : "lg"}
        showArrow
        loading={status === "submitting"}
        className="min-h-12 w-full sm:w-auto"
      >
        {status === "submitting"
          ? "Sending"
          : status === "error"
            ? "Try again"
            : contactContent.ctaLabel}
      </Button>
    </motion.form>
  );
}
