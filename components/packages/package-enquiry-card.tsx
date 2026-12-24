"use client";

import { useMutation } from "@tanstack/react-query";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { CustomSelect } from "@/components/ui/custom-select";
import { submitInquiry } from "@/lib/api";
import { SITE } from "@/lib/site";
import {
  hasFieldErrors,
  PACE_OPTIONS,
  TRAVELER_OPTIONS,
  validateInquiry,
  type InquiryField,
  type InquiryFieldErrors,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

interface PackageEnquiryCardProps {
  packageTitle: string;
  duration: string;
}

export function PackageEnquiryCard({
  packageTitle,
  duration,
}: PackageEnquiryCardProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    travelers: "2 travellers",
    pace: "Balanced",
    message: "",
  });
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<InquiryField, boolean>>
  >({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const validateCurrent = (next = form) =>
    validateInquiry(
      {
        ...next,
        destination: `${packageTitle} (${duration})`,
      },
      { requireMessage: false, minMessageLength: 5 },
    );

  const mutation = useMutation({
    mutationFn: () =>
      submitInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        travelers: form.travelers,
        pace: form.pace,
        destination: `${packageTitle} (${duration})`,
        message:
          form.message.trim() ||
          `I am interested in tailoring the ${packageTitle} (${duration}) package.`,
      }),
  });

  const updateField = <K extends InquiryField>(field: K, value: string) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    if (submittedOnce || touched[field]) {
      const nextErrors = validateCurrent(nextForm);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: InquiryField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateCurrent(form);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedOnce(true);
    const validationErrors = validateCurrent(form);
    setErrors(validationErrors);

    if (hasFieldErrors(validationErrors)) {
      const firstInvalid = Object.keys(validationErrors)[0];
      if (firstInvalid && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstInvalid}"], #pkg-${firstInvalid}`,
        );
        el?.focus();
      }
      return;
    }

    mutation.mutate();
  };

  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(
    `Hi India Travel, I'm interested in the "${packageTitle}" (${duration}) package. Could you share a tailored quote?`,
  )}`;

  const inputClass = (field: InquiryField) =>
    cn(
      "w-full border-b bg-transparent py-2.5 text-xs text-white placeholder:text-white/45 transition focus:outline-none sm:text-sm",
      errors[field]
        ? "border-red-300 focus:border-red-300"
        : "border-white/25 focus:border-accent",
    );

  const renderError = (field: InquiryField) =>
    errors[field] ? (
      <span
        id={`pkg-${field}-error`}
        role="alert"
        className="flex items-center gap-1 text-[11px] text-red-200"
      >
        <AlertCircle className="size-3 shrink-0" />
        {errors[field]}
      </span>
    ) : null;

  return (
    <div
      id="enquire"
      className="scroll-mt-36 bg-brand-950 p-6 text-white sm:p-7"
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
        Tailor this package
      </p>
      <h3 className="mt-2 font-serif text-3xl leading-[1.1] text-white">
        Request a private quote.
      </h3>
      <p className="mt-2 text-xs leading-6 text-white/70">
        No fixed prices or group buses. Share your dates and we&apos;ll craft a
        personal proposal within 24 hours.
      </p>

      {mutation.isSuccess ? (
        <div className="mt-6 border border-white/15 bg-white/5 p-5">
          <CheckCircle2 className="size-7 text-accent" strokeWidth={1.6} />
          <p className="mt-3 font-serif text-2xl text-white">Note received.</p>
          <p className="mt-2 text-xs leading-6 text-white/75">
            {mutation.data.message}
          </p>
          <button
            type="button"
            onClick={() => {
              mutation.reset();
              setSubmittedOnce(false);
              setTouched({});
              setErrors({});
              setForm({
                name: "",
                email: "",
                phone: "",
                travelers: "2 travellers",
                pace: "Balanced",
                message: "",
              });
            }}
            className="mt-4 text-[11px] font-medium text-accent underline underline-offset-4"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <input
              id="pkg-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "pkg-name-error" : undefined}
              placeholder="Your name *"
              aria-label="Your name"
              className={inputClass("name")}
            />
            {renderError("name")}
          </div>

          <div className="flex flex-col gap-1.5">
            <input
              id="pkg-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "pkg-email-error" : undefined}
              placeholder="Email address *"
              aria-label="Email address"
              className={inputClass("email")}
            />
            {renderError("email")}
          </div>

          <div className="flex flex-col gap-1.5">
            <input
              id="pkg-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "pkg-phone-error" : undefined}
              placeholder="Phone / WhatsApp"
              aria-label="Phone or WhatsApp"
              className={inputClass("phone")}
            />
            {renderError("phone")}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="pkg-travelers"
                className="text-[10px] uppercase tracking-[0.14em] text-white/55"
              >
                Travellers
              </label>
              <CustomSelect
                id="pkg-travelers"
                name="travelers"
                variant="dark"
                value={form.travelers}
                onValueChange={(value) => updateField("travelers", value)}
                options={TRAVELER_OPTIONS}
                error={errors.travelers}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="pkg-pace"
                className="text-[10px] uppercase tracking-[0.14em] text-white/55"
              >
                Pace
              </label>
              <CustomSelect
                id="pkg-pace"
                name="pace"
                variant="dark"
                value={form.pace}
                onValueChange={(value) => updateField("pace", value)}
                options={PACE_OPTIONS}
                error={errors.pace}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <textarea
              id="pkg-message"
              name="message"
              rows={2}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                errors.message ? "pkg-message-error" : undefined
              }
              placeholder="Travel month, hotel style or extra stops..."
              aria-label="Special requests"
              className={cn("resize-none leading-5", inputClass("message"))}
            />
            {renderError("message")}
          </div>

          {mutation.isError && (
            <p
              className="flex items-center gap-1.5 rounded-lg border border-red-300/40 bg-red-950/50 px-3 py-2 text-xs text-red-200"
              role="alert"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              {mutation.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="mt-2 inline-flex w-full items-center justify-between gap-3 rounded-full bg-accent px-5 py-3.5 text-xs font-medium text-brand-950 transition hover:bg-brand-200 disabled:opacity-60"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send enquiry
                <ArrowUpRight className="size-4" />
              </>
            )}
          </button>
        </form>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-medium text-white transition hover:border-white hover:bg-white/10"
      >
        <WhatsAppIcon className="size-4 text-[#25D366]" />
        Chat on WhatsApp
      </a>
    </div>
  );
}
