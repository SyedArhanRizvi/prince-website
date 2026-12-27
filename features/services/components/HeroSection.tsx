"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";

/* ---------- Dynamic Data Interfaces ---------- */
export interface HeroDynamicData {
  title?: string;
  description?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export interface HeroConfigData {
  phoneDisplay?: string;
  phoneTel?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  formTitle?: string;
  formDescription?: string;
  services?: readonly string[];
}

/* ---------- Form & Component Types ---------- */
export type EnquiryValues = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  details: string;
  company: string; // honeypot
};

type FieldName = "fullName" | "phone" | "email" | "service";
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

type HeroSectionProps = {
  dynamicData?: HeroDynamicData;
  config?: HeroConfigData;
  /** Optional override. If omitted, the form posts to the Google Sheet. */
  onSubmit?: (values: EnquiryValues) => Promise<void>;
};

const EMPTY_FORM: EnquiryValues = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  details: "",
  company: "",
};

/* ---------- Config ---------- */
const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
const THANK_YOU_PATH = "/thank-you";
const REQUEST_TIMEOUT_MS = 20000;

// Used only when no `config.services` is passed in
const FALLBACK_SERVICES: readonly string[] = [
  "New Sofa",
  "New Bed",
  "New Highback Chair",
  "New Dining Chair",
  "New Recliner",
  "Sofa Repair",
  "Sofa-Cum-Bed Repair",
  "Bed Repair",
  "Highback Chair Repair",
  "Dining Chair Repair",
  "Recliner Repair",
  "Other",
];

/* ---------- Validation ---------- */
// Letters and single spaces only
const NAME_REGEX = /^\p{L}+(?: \p{L}+)*$/u;

/**
 * Accepts: 9876543210, 09876543210, 919876543210, +91 98765-43210
 * Returns the clean 10-digit number or null.
 */
function normalizeIndianPhone(raw: string): string | null {
  let d = raw.replace(/[\s-]/g, "");
  if (!/^\+?\d+$/.test(d)) return null;
  d = d.replace(/^\+/, "");

  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);

  if (!/^[6-9]\d{9}$/.test(d)) return null; // Indian mobiles start with 6-9
  if (/^(\d)\1{9}$/.test(d)) return null; // e.g. 9999999999
  return d;
}

function validate(v: EnquiryValues): FormErrors {
  const e: FormErrors = {};
  const name = v.fullName.trim();

  if (!name) e.fullName = "Please enter your name.";
  else if (!NAME_REGEX.test(name)) e.fullName = "Use letters and spaces only.";
  else if (name.replace(/\s/g, "").length < 3)
    e.fullName = "Name must be at least 3 letters.";

  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!normalizeIndianPhone(v.phone))
    e.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!v.service) e.service = "Please choose a service.";

  // Optional: validate only when filled
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";

  return e;
}

/* ---------- Google Apps Script submit ---------- */
function getIndiaDateTime() {
  const now = new Date();
  const date = now.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const time = now
    .toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();
  return { date, time };
}

async function sendToSheet(v: EnquiryValues): Promise<void> {
  if (!SCRIPT_URL) throw new Error("Missing NEXT_PUBLIC_GOOGLE_SCRIPT_URL");

  const { date, time } = getIndiaDateTime();

  // URLSearchParams body = simple request: no custom headers, no preflight
  const body = new URLSearchParams({
    name: v.fullName.trim(),
    phone: `+91${normalizeIndianPhone(v.phone)}`,
    email: v.email.trim(),
    service: v.service,
    message: v.details.trim(),
    date,
    time,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      body,
      signal: controller.signal,
    });
    if (!res.ok) throw new Error("Request failed");

    const json: { result?: string; message?: string } = await res.json();
    if (json.result !== "success") throw new Error(json.message || "Request failed");
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Animation ---------- */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

const lineUp = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};

/* ---------- Shared input styles ---------- */
const inputClass =
  "w-full rounded-xl border bg-white/60 px-3.5 py-3 text-base text-[var(--color-heading)] placeholder:text-[var(--color-muted)] transition-[border-color,background-color,box-shadow] duration-200 hover:border-[var(--color-muted)] focus:border-[var(--color-bronze)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze)]/25 disabled:cursor-not-allowed disabled:opacity-70 sm:px-4 lg:py-3";

const inputState = (error?: string) =>
  error
    ? "border-red-400 bg-red-50/40 focus:border-red-400 focus:ring-red-400/20"
    : "border-[var(--color-border)]";

function Field({
  id,
  label,
  optional = false,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="flex items-center justify-between text-sm font-medium text-[var(--color-heading)]"
      >
        <span>
          {label}
          {!optional && (
            <span aria-hidden="true" className="ml-0.5 text-[var(--color-bronze)]">
              *
            </span>
          )}
        </span>
        {optional && (
          <span className="rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-[11px] font-normal text-[var(--color-muted)]">
            Optional
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Icons ---------- */
function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 7.5l5 5 5-5" />
    </svg>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-button-text)]/30 border-t-[var(--color-button-text)]"
    />
  );
}

/* ---------- Enquiry form ---------- */
function EnquiryForm({
  formTitle,
  formDescription,
  services,
  onSubmit,
}: {
  formTitle?: string;
  formDescription?: string;
  services?: readonly string[];
  onSubmit?: (values: EnquiryValues) => Promise<void>;
}) {
  const router = useRouter();
  const [values, setValues] = useState<EnquiryValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const serviceList = services && services.length > 0 ? services : FALLBACK_SERVICES;
  const loading = status === "sending";
  const success = status === "success";
  const locked = loading || success;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let next = value;

    // Block bad characters while typing
    if (name === "fullName") {
      next = value
        .replace(/[^\p{L} ]/gu, "")
        .replace(/^ +/, "")
        .replace(/ {2,}/g, " ");
    } else if (name === "phone") {
      next = value.replace(/[^\d+\s-]/g, "");
    }

    setValues((prev) => ({ ...prev, [name]: next }));
    if (errors[name as FieldName]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (locked) return;

    // Honeypot: bots fill this, humans never see it
    if (values.company) return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = (["fullName", "phone", "service", "email"] as FieldName[]).find(
      (k) => found[k]
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      if (onSubmit) await onSubmit(values);
      else await sendToSheet(values);

      setStatus("success");
      router.push(THANK_YOU_PATH);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof DOMException && err.name === "AbortError"
          ? "The request took too long. Please check your connection and try again."
          : "Your enquiry could not be sent. Please try again or call us."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Enquiry form"
      aria-busy={loading}
      className="relative grid grid-cols-1 gap-4 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:grid-cols-2 sm:gap-4 sm:p-7 lg:gap-3.5 lg:p-6 xl:p-7"
    >
      {(formTitle || formDescription) && (
        <div className="sm:col-span-2">
          {formTitle && (
            <h2 className="cf-heading-exempt text-2xl leading-tight tracking-tight sm:text-3xl xl:text-4xl">
              {formTitle}
            </h2>
          )}
          {formDescription && (
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-paragraph)]">
              {formDescription}
            </p>
          )}
        </div>
      )}

      {/* Honeypot */}
      <input
        type="text"
        name="company"
        value={values.company}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <Field id="fullName" label="Full name" error={errors.fullName}>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          maxLength={50}
          value={values.fullName}
          onChange={handleChange}
          disabled={locked}
          required
          aria-required="true"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={`${inputClass} ${inputState(errors.fullName)}`}
        />
      </Field>

      <Field id="phone" label="Phone number" error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          maxLength={17}
          value={values.phone}
          onChange={handleChange}
          disabled={locked}
          required
          aria-required="true"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={`${inputClass} ${inputState(errors.phone)}`}
        />
      </Field>

      <Field id="email" label="Email address" optional error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={100}
          value={values.email}
          onChange={handleChange}
          disabled={locked}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${inputClass} ${inputState(errors.email)}`}
        />
      </Field>

      <Field id="service" label="Service you need" error={errors.service}>
        <div className="relative">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={handleChange}
            disabled={locked}
            required
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`${inputClass} ${inputState(errors.service)} cursor-pointer appearance-none pr-10 ${
              values.service ? "" : "text-[var(--color-muted)]"
            }`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceList.map((service) => (
              <option
                key={service}
                value={service}
                className="text-[var(--color-heading)]"
              >
                {service}
              </option>
            ))}
          </select>
          <ChevronIcon />
        </div>
      </Field>

      <Field
        id="details"
        label="Project details"
        optional
        className="sm:col-span-2"
      >
        <textarea
          id="details"
          name="details"
          maxLength={1000}
          placeholder="Tell us about the piece, its condition, size or the look you want"
          value={values.details}
          onChange={handleChange}
          disabled={locked}
          className={`${inputClass} ${inputState()} h-24 resize-none sm:h-28 lg:h-20 xl:h-24`}
        />
      </Field>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 sm:col-span-2"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={locked}
        title="Send your enquiry and get a free quote"
        className="mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-button)] px-6 py-3.5 text-sm font-medium text-[var(--color-button-text)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] disabled:cursor-not-allowed disabled:opacity-80 sm:col-span-2 sm:text-base"
      >
        {loading ? (
          <>
            <Spinner />
            Sending enquiry...
          </>
        ) : success ? (
          <>
            <Spinner />
            Sent! Redirecting...
          </>
        ) : (
          "Send enquiry"
        )}
      </button>

      <span className="sr-only" role="status" aria-live="polite">
        {loading ? "Sending your enquiry" : success ? "Enquiry sent" : ""}
      </span>
    </form>
  );
}

/* ---------- Hero ---------- */
function HeroSection({ dynamicData, config, onSubmit }: HeroSectionProps) {
  const title = dynamicData?.title;
  const description = dynamicData?.description;
  const backgroundImage = dynamicData?.backgroundImage;
  const backgroundAlt = dynamicData?.backgroundAlt ?? "";

  const phoneDisplay = config?.phoneDisplay;
  const phoneTel = config?.phoneTel;
  const whatsappDigits = config?.whatsappNumber?.replace(/\D/g, "");
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}${
        config?.whatsappMessage
          ? `?text=${encodeURIComponent(config.whatsappMessage)}`
          : ""
      }`
    : undefined;

  const ctaBase =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:px-7 sm:py-3.5 sm:text-base";

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Services"
        className="relative isolate flex min-h-[100svh] w-full items-center bg-[var(--color-heading)] px-0 pb-20 pt-28 sm:pb-24 sm:pt-32 lg:min-h-[100svh] lg:pb-12 lg:pt-28 xl:pb-16 xl:pt-32"
      >
        {/* Dynamic background image */}
        {backgroundImage && (
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            title={backgroundAlt || undefined}
            fill
            priority
            quality={80}
            sizes="100vw"
            className="-z-20 object-cover"
          />
        )}
        {/* Overlays keep the text readable on any image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[var(--color-heading)]/80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-heading)]/90 via-[var(--color-heading)]/50 to-[var(--color-heading)]/25"
        />

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
            {/* Left: dynamic content + dynamic actions */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="min-w-0 lg:col-span-7"
            >
              {title && (
                <h1 className="max-w-3xl text-[clamp(2.25rem,4.4vw,4.5rem)] leading-[1.08] tracking-tight !text-[var(--color-background)]">
                  <span className="block overflow-hidden pb-[0.12em]">
                    <motion.span variants={lineUp} className="block">
                      {title}
                    </motion.span>
                  </span>
                </h1>
              )}

              {description && (
                <motion.p
                  variants={fade}
                  className="cf-supporting-para mt-5 max-w-2xl text-[clamp(1rem,1.35vw,1.25rem)] leading-relaxed text-[var(--color-background)]/80 sm:mt-6"
                >
                  {description}
                </motion.p>
              )}

              {(phoneTel || whatsappHref) && (
                <motion.div
                  variants={fade}
                  className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap"
                >
                  {phoneTel && (
                    <a
                      href={`tel:${phoneTel}`}
                      title={phoneDisplay ? `Call us on ${phoneDisplay}` : "Call us"}
                      aria-label={
                        phoneDisplay ? `Call us on ${phoneDisplay}` : "Call us"
                      }
                      className={`${ctaBase} w-full bg-[var(--color-background)] text-[var(--color-heading)] hover:bg-[var(--color-bronze)] hover:text-[var(--color-button-text)] sm:w-auto`}
                    >
                      <PhoneIcon />
                      Call us
                    </a>
                  )}
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Chat with us on WhatsApp"
                      aria-label="Chat with us on WhatsApp (opens in a new tab)"
                      className={`${ctaBase} w-full border border-[var(--color-background)]/40 text-[var(--color-background)] hover:border-[var(--color-background)] hover:bg-[var(--color-background)]/10 sm:w-auto`}
                    >
                      <ChatIcon />
                      WhatsApp us
                    </a>
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* Right: dynamic enquiry form */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              className="min-w-0 lg:col-span-5"
            >
              <EnquiryForm
                formTitle={config?.formTitle}
                formDescription={config?.formDescription}
                services={config?.services}
                onSubmit={onSubmit}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default HeroSection;