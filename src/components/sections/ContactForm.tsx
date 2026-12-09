import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "../../config/site";
import { contactContent } from "../../content";
import { trackEvent } from "../../lib/analytics";
import { cn } from "../../lib/cn";
import {
  BUDGET_OPTIONS,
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
  onClearPackage?: () => void;
  compact?: boolean;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm({
  idPrefix = "contact",
  selectedPackage,
  preselectedService,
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

  const inputBaseClass = cn(
    "w-full rounded-xl border border-white/15 px-4 text-sm text-offwhite placeholder:text-muted/70 transition-colors focus:border-lime focus:outline-none",
    compact ? "bg-white/[0.05] py-2.5 backdrop-blur-sm" : "bg-charcoal py-3"
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      phone: "",
      websiteOrInstagram: "",
      industry: "",
      services: [],
      monthlyBudget: "",
      packageInterest: selectedPackage ?? "",
      projectDetails: "",
      honeypot: "",
      turnstileToken: "",
    },
  });

  const selectedServices = watch("services") ?? [];
  const selectedBudget = watch("monthlyBudget") ?? "";
  const activePackage = watch("packageInterest") ?? "";
  const projectDetailsValue = watch("projectDetails") ?? "";

  useEffect(() => {
    setValue("packageInterest", selectedPackage ?? "", {
      shouldDirty: Boolean(selectedPackage),
    });
  }, [selectedPackage, setValue]);

  useEffect(() => {
    if (!preselectedService) {
      return;
    }
    const current = getValues("services") ?? [];
    if (!current.includes(preselectedService)) {
      setValue("services", [...current, preselectedService], {
        shouldValidate: true,
        shouldDirty: true,
      });
      clearErrors("services");
    }
  }, [preselectedService, getValues, setValue, clearErrors]);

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
    reset({
      fullName: "",
      businessName: "",
      email: "",
      phone: "",
      websiteOrInstagram: "",
      industry: "",
      services: [],
      monthlyBudget: "",
      packageInterest: "",
      projectDetails: "",
      honeypot: "",
      turnstileToken: "",
    });
    onClearPackage?.();
    formStartedAtRef.current = Date.now();
    setErrorMessage("");
    setSubmittedSnapshot(null);
    setStatus("idle");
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
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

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
    submittedSnapshot ?? getValues()
  );

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="py-8 text-center sm:py-12"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-lime/30 bg-lime/15 text-lime">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-offwhite sm:text-3xl">
          {contactContent.successTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {contactContent.successMessage}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {fallbackWhatsAppUrl && (
            <Button
              variant="primary"
              size="md"
              href={fallbackWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("Contact", {
                  source: "contact_success_whatsapp",
                })
              }
            >
              Follow Up on WhatsApp
            </Button>
          )}
          <Button
            variant="secondary"
            size="md"
            type="button"
            onClick={handleResetInquiry}
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={compact ? "space-y-4" : "space-y-6"}
    >
      {activePackage && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-lime/35 bg-lime/10 px-4 py-3">
          <div className="flex items-center gap-2.5 text-sm font-medium text-offwhite">
            <Sparkles className="h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
            <span>
              Selected plan:{" "}
              <strong className="font-display text-lime">{activePackage}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={handleClearPackage}
            aria-label="Clear selected plan"
            className="rounded-lg p-1 text-muted transition-colors hover:bg-white/10 hover:text-offwhite cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/35 bg-red-500/10 p-4 text-sm text-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <div className="flex-1">
              <div className="font-display font-semibold text-white">
                {contactContent.errorTitle}
              </div>
              <p className="mt-1 text-red-100/90">
                {errorMessage || contactContent.errorMessage}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 font-display text-xs font-semibold text-white transition-colors hover:bg-white/25 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry Submission
                </button>
                {fallbackWhatsAppUrl ? (
                  <a
                    href={fallbackWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("Contact", {
                        source: "contact_error_whatsapp_fallback",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-display text-xs font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                ) : (
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      "Project Inquiry — Officien Hub"
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-display text-xs font-semibold text-charcoal transition-colors hover:bg-lime-hover"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email Us Directly
                  </a>
                )}
              </div>
            </div>
          </div>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-fullName`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Full Name <span className="text-lime">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? `${idPrefix}-fullName-error` : undefined
            }
            className={cn(inputBaseClass, errors.fullName && "border-red-400")}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p
              id={`${idPrefix}-fullName-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-businessName`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Business / Brand Name
          </label>
          <input
            id={`${idPrefix}-businessName`}
            type="text"
            autoComplete="organization"
            placeholder="Company or brand name"
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={
              errors.businessName ? `${idPrefix}-businessName-error` : undefined
            }
            className={cn(
              inputBaseClass,
              errors.businessName && "border-red-400"
            )}
            {...register("businessName")}
          />
          {errors.businessName && (
            <p
              id={`${idPrefix}-businessName-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.businessName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Email Address <span className="text-lime">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@brand.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? `${idPrefix}-email-error` : undefined
            }
            className={cn(inputBaseClass, errors.email && "border-red-400")}
            {...register("email")}
          />
          {errors.email && (
            <p
              id={`${idPrefix}-email-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Phone / WhatsApp <span className="text-lime">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? `${idPrefix}-phone-error` : undefined
            }
            className={cn(inputBaseClass, errors.phone && "border-red-400")}
            {...register("phone")}
          />
          {errors.phone && (
            <p
              id={`${idPrefix}-phone-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-websiteOrInstagram`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Website or Instagram Handle
          </label>
          <input
            id={`${idPrefix}-websiteOrInstagram`}
            type="text"
            placeholder="https://... or @yourbrand"
            aria-invalid={Boolean(errors.websiteOrInstagram)}
            aria-describedby={
              errors.websiteOrInstagram
                ? `${idPrefix}-websiteOrInstagram-error`
                : undefined
            }
            className={cn(
              inputBaseClass,
              errors.websiteOrInstagram && "border-red-400"
            )}
            {...register("websiteOrInstagram")}
          />
          {errors.websiteOrInstagram && (
            <p
              id={`${idPrefix}-websiteOrInstagram-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.websiteOrInstagram.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-industry`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Industry <span className="text-lime">*</span>
          </label>
          <select
            id={`${idPrefix}-industry`}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={
              errors.industry ? `${idPrefix}-industry-error` : undefined
            }
            className={cn(
              inputBaseClass,
              "cursor-pointer",
              errors.industry && "border-red-400"
            )}
            {...register("industry")}
          >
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
          {errors.industry && (
            <p
              id={`${idPrefix}-industry-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-300"
            >
              {errors.industry.message}
            </p>
          )}
        </div>
      </div>

      {/* Services Required */}
      <fieldset
        aria-invalid={Boolean(errors.services)}
        aria-describedby={
          errors.services ? `${idPrefix}-services-error` : undefined
        }
      >
        <legend className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite">
          Services Required <span className="text-lime">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((service) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer",
                  isSelected
                    ? "border-lime bg-lime text-charcoal font-semibold shadow-[0_4px_14px_rgba(163,230,53,0.22)]"
                    : compact
                      ? "border-white/15 bg-white/[0.04] text-offwhite/90 hover:border-lime/50 hover:text-offwhite"
                      : "border-white/15 bg-charcoal text-offwhite/90 hover:border-lime/50 hover:text-offwhite"
                )}
              >
                {service}
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p
            id={`${idPrefix}-services-error`}
            role="alert"
            className="mt-2 text-xs text-red-300"
          >
            {errors.services.message}
          </p>
        )}
      </fieldset>

      {/* Monthly Budget */}
      <fieldset
        aria-invalid={Boolean(errors.monthlyBudget)}
        aria-describedby={
          errors.monthlyBudget ? `${idPrefix}-budget-error` : undefined
        }
      >
        <legend className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite">
          Estimated Monthly Budget <span className="text-lime">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BUDGET_OPTIONS.map((option) => {
            const isChecked = selectedBudget === option;
            return (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all duration-150 focus-within:ring-2 focus-within:ring-lime",
                  isChecked
                    ? "border-lime bg-lime/15 text-lime font-semibold"
                    : compact
                      ? "border-white/15 bg-white/[0.04] text-offwhite/90 hover:border-lime/40"
                      : "border-white/15 bg-charcoal text-offwhite/90 hover:border-lime/40"
                )}
              >
                <input
                  type="radio"
                  value={option}
                  className="sr-only"
                  {...register("monthlyBudget")}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-3 w-3 shrink-0 rounded-full border",
                    isChecked
                      ? "border-lime bg-lime"
                      : "border-white/35 bg-transparent"
                  )}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        {errors.monthlyBudget && (
          <p
            id={`${idPrefix}-budget-error`}
            role="alert"
            className="mt-2 text-xs text-red-300"
          >
            {errors.monthlyBudget.message}
          </p>
        )}
      </fieldset>

      {/* Project Details */}
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor={`${idPrefix}-projectDetails`}
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-offwhite"
          >
            Project Details &amp; Goals
          </label>
          <span
            className={cn(
              "text-xs tabular-nums",
              projectDetailsValue.length > 1900 ? "text-lime" : "text-muted"
            )}
          >
            {projectDetailsValue.length} / 2000
          </span>
        </div>
        <textarea
          id={`${idPrefix}-projectDetails`}
          rows={compact ? 3 : 4}
          maxLength={2000}
          placeholder="Tell us about your brand, target audience, timeline, or automation needs..."
          aria-invalid={Boolean(errors.projectDetails)}
          aria-describedby={
            errors.projectDetails
              ? `${idPrefix}-projectDetails-error`
              : undefined
          }
          className={cn(
            inputBaseClass,
            "resize-y",
            errors.projectDetails && "border-red-400"
          )}
          {...register("projectDetails")}
        />
        {errors.projectDetails && (
          <p
            id={`${idPrefix}-projectDetails-error`}
            role="alert"
            className="mt-1.5 text-xs text-red-300"
          >
            {errors.projectDetails.message}
          </p>
        )}
      </div>

      {siteConfig.turnstileSiteKey.trim().length > 0 && (
        <div ref={turnstileContainerRef} className="min-h-[65px]" />
      )}

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size={compact ? "md" : "lg"}
          showArrow
          loading={status === "submitting"}
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting"
            ? "Sending Inquiry..."
            : contactContent.ctaLabel}
        </Button>
      </div>
    </form>
  );
}
