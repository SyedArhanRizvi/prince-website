"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import Image from "next/image";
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
};

type HeroSectionProps = {
  dynamicData?: HeroDynamicData;
  config?: HeroConfigData;
  onSubmit?: (values: EnquiryValues) => Promise<void>;
};

const EMPTY_FORM: EnquiryValues = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  details: "",
};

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
  "w-full rounded-xl border border-[var(--color-border)] bg-white/60 px-3.5 py-3 text-base text-[var(--color-heading)] placeholder:text-[var(--color-muted)] transition-colors duration-200 hover:border-[var(--color-muted)] focus:border-[var(--color-bronze)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-bronze)]/25 sm:px-4 lg:py-2.5 lg:text-[15px]";

function Field({
  id,
  label,
  optional = false,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="text-sm font-medium text-[var(--color-heading)]"
      >
        {label}
        {optional && (
          <span className="ml-1.5 font-normal text-[var(--color-muted)]">
            (Optional)
          </span>
        )}
      </label>
      {children}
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
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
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

/* ---------- Enquiry form ---------- */
function EnquiryForm({
  formTitle,
  formDescription,
  services = [],
  onSubmit,
}: {
  formTitle?: string;
  formDescription?: string;
  services?: readonly string[];
  onSubmit?: (values: EnquiryValues) => Promise<void>;
}) {
  const [values, setValues] = useState<EnquiryValues>(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      if (onSubmit) {
        await onSubmit(values);
      }
      setValues(EMPTY_FORM);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Enquiry form"
      className="grid grid-cols-1 gap-3.5 rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:grid-cols-2 sm:gap-4 sm:p-7 lg:gap-3 lg:p-6 xl:p-7"
    >
      {(formTitle || formDescription) && (
        <div className="sm:col-span-2">
          {formTitle && (
            <h2 className="text-2xl leading-tight tracking-tight sm:text-3xl xl:text-4xl">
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

      <Field id="fullName" label="Full name">
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="Your full name"
          value={values.fullName}
          onChange={handleChange}
          className={inputClass}
        />
      </Field>

      <Field id="phone" label="Phone number">
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          pattern="[+0-9\s\-]{7,15}"
          title="Enter a valid phone number"
          placeholder="Your phone number"
          value={values.phone}
          onChange={handleChange}
          className={inputClass}
        />
      </Field>

      <Field id="email" label="Email address" optional>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          className={inputClass}
        />
      </Field>

      <Field id="service" label="Service you need">
        <div className="relative">
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer appearance-none pr-10 ${
              values.service ? "" : "text-[var(--color-muted)]"
            }`}
          >
            <option value="" disabled>
              Select service
            </option>
            {services.map((service) => (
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
        label="Project details & description"
        className="sm:col-span-2"
      >
        <textarea
          id="details"
          name="details"
          placeholder="Tell us about the piece, its condition, size or the look you want"
          value={values.details}
          onChange={handleChange}
          className={`${inputClass} h-24 resize-none sm:h-28 lg:h-20`}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-button)] px-6 py-3.5 text-sm font-medium text-[var(--color-button-text)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] disabled:cursor-not-allowed disabled:opacity-70 sm:col-span-2 sm:text-base lg:py-3"
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>

      <div aria-live="polite" className="sm:col-span-2 empty:hidden">
        {status === "success" && (
          <p className="rounded-xl bg-[var(--color-olive)]/15 px-4 py-2.5 text-sm text-[var(--color-heading)]">
            Thank you. Your enquiry has been sent and we will contact you soon.
          </p>
        )}
        {status === "error" && (
          <p
            role="alert"
            className="rounded-xl bg-[var(--color-bronze)]/15 px-4 py-2.5 text-sm text-[var(--color-heading)]"
          >
            Your enquiry could not be sent. Please try again or call us.
          </p>
        )}
      </div>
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
    "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:px-6 sm:py-3.5 sm:text-base";

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Services"
        className="relative isolate flex min-h-[100svh] w-full items-center bg-[var(--color-heading)] px-0 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
      >
        {/* Dynamic background image */}
        {backgroundImage && (
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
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
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            {/* Left: dynamic content + dynamic actions */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="min-w-0 lg:col-span-7"
            >
              {title && (
                <h1 className="max-w-3xl text-[clamp(2rem,3.6vw,3.625rem)] leading-[1.1] tracking-tight !text-[var(--color-background)]">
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
                  className="mt-4 max-w-2xl text-[clamp(0.95rem,1.25vw,1.125rem)] leading-relaxed text-[var(--color-background)]/80 sm:mt-5"
                >
                  {description}
                </motion.p>
              )}

              {(phoneTel || whatsappHref) && (
                <motion.div
                  variants={fade}
                  className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
                >
                  {phoneTel && (
                    <a
                      href={`tel:${phoneTel}`}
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