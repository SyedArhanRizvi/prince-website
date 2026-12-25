"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiChevronDown,
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

/* ---------- Config ---------- */
// Paste your deployed Google Apps Script Web App URL here (or in .env.local)
const SCRIPT_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ||
  "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

const THANK_YOU_PATH = "/thank-you";
const REQUEST_TIMEOUT_MS = 20000;

/* ---------- Static data ---------- */
const EASE = [0.22, 1, 0.36, 1];

const PHONE_LABEL = "+91 63985 55038";
const PHONE_HREF = "tel:+916398555038";
const WHATSAPP_HREF = "https://wa.me/916398555038";
const EMAIL = "contact.comfortify@gmail.com";
const ADDRESS = "Near Sikandarpur Metro Station, Gurugram, Haryana 122004";

const DETAILS = [
  {
    icon: FiPhone,
    label: "Call us",
    value: PHONE_LABEL,
    href: PHONE_HREF,
    title: `Call us on ${PHONE_LABEL}`,
  },
  {
    icon: FiMail,
    label: "Email us",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    title: `Email us at ${EMAIL}`,
  },
  // No href on purpose: plain address, no map link
  { icon: FiMapPin, label: "Visit us", value: ADDRESS },
];

const SOCIALS = [
  { icon: FiInstagram, label: "Instagram", href: "https://www.instagram.com/visit_comfortify.in/" },
  { icon: FiFacebook, label: "Facebook", href: "https://www.facebook.com/share/1KmrvdWeNB/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: WHATSAPP_HREF },
];

const SERVICE_CATEGORIES = [
  {
    category: "New Custom Furniture",
    items: [
      { title: "New Sofa", desc: "Custom-made, built to last", href: "/new-sofa" },
      { title: "New Bed", desc: "Sturdy, custom-crafted bed frames", href: "/new-bed" },
      { title: "New Highback Chair", desc: "Ergonomic and statement seating", href: "/new-highback-chair" },
      { title: "New Dining Chair", desc: "Elegant sets for every table", href: "/new-dining-chair" },
      { title: "New Recliner", desc: "Plush, smooth-reclining designs", href: "/new-recliner" },
    ],
  },
  {
    category: "Repair & Upholstery",
    items: [
      { title: "Sofa Repair", desc: "Restore comfort, foam, and shape", href: "/sofa-repair" },
      { title: "Sofa-Cum-Bed Repair", desc: "Folding frames, hinges, and fabric", href: "/sofa-cum-bed-repair" },
      { title: "Bed Repair", desc: "Frame reinforcement, headboards, and polish", href: "/bed-repair" },
      { title: "Highback Chair Repair", desc: "Cushioning, upholstery, and frame fixes", href: "/highback-chair-repair" },
      { title: "Dining Chair Repair", desc: "Joints, seats, and finishes", href: "/dining-chair-repair" },
      { title: "Recliner Repair", desc: "Mechanisms, motors, and fabric", href: "/recliner-repair" },
    ],
  },
];

const ALL_SERVICE_TITLES = [
  ...SERVICE_CATEGORIES.flatMap((c) => c.items.map((i) => i.title)),
  "Other",
];

const INITIAL = { name: "", phone: "", email: "", service: "", message: "", company: "" };

/* ---------- Validation ---------- */
// Letters and single spaces only, minimum 3 letters
const NAME_REGEX = /^\p{L}+(?: \p{L}+)*$/u;

/**
 * Accepts: 9876543210, 09876543210, 919876543210, +91 98765-43210
 * Returns the clean 10-digit number or null.
 */
function normalizeIndianPhone(raw) {
  let d = raw.replace(/[\s-]/g, "");
  if (!/^\+?\d+$/.test(d)) return null;
  d = d.replace(/^\+/, "");

  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);

  if (!/^[6-9]\d{9}$/.test(d)) return null; // Indian mobiles start with 6-9
  if (/^(\d)\1{9}$/.test(d)) return null; // e.g. 9999999999
  return d;
}

function validate(v) {
  const e = {};
  const name = v.name.trim();

  if (!name) e.name = "Please enter your name.";
  else if (!NAME_REGEX.test(name)) e.name = "Use letters and spaces only.";
  else if (name.replace(/\s/g, "").length < 3) e.name = "Name must be at least 3 letters.";

  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!normalizeIndianPhone(v.phone)) e.phone = "Enter a valid 10-digit Indian mobile number.";

  if (!v.service) e.service = "Please choose a service.";

  // Optional fields: validate only when filled
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";

  return e;
}

/* ---------- Submit to Google Apps Script ---------- */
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

async function sendMessage(v) {
  const { date, time } = getIndiaDateTime();

  // URLSearchParams body = simple request: no custom headers, no preflight
  const body = new URLSearchParams({
    name: v.name.trim(),
    phone: `+91${normalizeIndianPhone(v.phone)}`,
    email: v.email.trim(),
    service: v.service,
    message: v.message.trim(),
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

    const json = await res.json();
    if (json.result !== "success") throw new Error(json.message || "Request failed");
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Shared styles ---------- */
const inputBase =
  "w-full rounded-xl border bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm sm:text-base text-[var(--color-heading)] outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[var(--color-muted)] focus:bg-white focus:border-[var(--color-bronze)] focus:ring-2 focus:ring-[var(--color-bronze)]/15 disabled:cursor-not-allowed disabled:opacity-70";

const inputState = (error) =>
  error
    ? "border-red-400 bg-red-50/30 focus:border-red-400 focus:ring-red-400/15"
    : "border-[var(--color-border)]";

/* ---------- Animation variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.03 } },
};

const rise = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const viewport = { once: true, amount: 0.1 };

/* ---------- Field wrapper ---------- */
function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--color-heading)] sm:text-sm"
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
        <p id={`${id}-error`} role="alert" className="mt-1 text-[11px] font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Detail row (link or plain text) ---------- */
function DetailRow({ icon: Icon, label, value, href, title }) {
  const inner = (
    <>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 text-[var(--color-heading)] transition-all duration-300 ${
          href
            ? "group-hover:border-[var(--color-bronze)] group-hover:bg-[var(--color-bronze)] group-hover:text-white"
            : ""
        }`}
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
          {label}
        </span>
        <span
          className={`break-words text-sm font-medium text-[var(--color-heading)] sm:text-base ${
            href ? "transition-colors duration-300 group-hover:text-[var(--color-bronze)]" : ""
          }`}
        >
          {value}
        </span>
      </span>
    </>
  );

  return href ? (
    <a href={href} title={title} className="group flex items-center gap-3.5">
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-3.5">{inner}</div>
  );
}

/* ---------- Section ---------- */
function ContactSection({ headingAsH1 = false } = {}) {
  const router = useRouter();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let next = value;

    // Block bad characters while typing
    if (name === "name") {
      next = value.replace(/[^\p{L} ]/gu, "").replace(/^ +/, "").replace(/ {2,}/g, " ");
    } else if (name === "phone") {
      next = value.replace(/[^\d+\s-]/g, "");
    }

    setValues((prev) => ({ ...prev, [name]: next }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading" || status === "success") return;

    // Honeypot: bots fill this, humans never see it
    if (values.company) return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = ["name", "phone", "service", "email"].find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    try {
      await sendMessage(values);
      setStatus("success");
      router.push(THANK_YOU_PATH);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.name === "AbortError"
          ? "The request took too long. Please check your connection and try again."
          : "Something went wrong. Please try again or call us directly."
      );
    }
  };

  const loading = status === "loading";
  const success = status === "success";
  const locked = loading || success;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative flex w-full items-center overflow-hidden bg-[var(--color-background)] py-12 lg:h-[calc(100vh-5rem)] lg:max-h-[850px] lg:min-h-[680px] lg:py-0"
      >
        <div className="absolute left-5 right-5 top-0 h-px bg-[var(--color-border)] opacity-60 sm:left-8 sm:right-8 lg:left-12 lg:right-12" />

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* ================= LEFT: Info ================= */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="flex flex-col lg:col-span-5"
            >
              <motion.span
                variants={rise}
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-bronze)] sm:text-xs"
              >
                <span className="h-px w-6 bg-[var(--color-bronze)]" />
                Get In Touch
              </motion.span>

              {headingAsH1 ? (
                <motion.h1
                  id="contact-heading"
                  variants={rise}
                  className="cf-heading-exempt mt-3 text-[30px] leading-[1.12] tracking-tight text-[var(--color-heading)] sm:text-[38px] lg:text-[44px] xl:text-[50px]"
                >
                  Sofa &amp; furniture repair in{" "}
                  <span className="italic text-[var(--color-bronze)]">Gurugram, Delhi NCR</span>
                </motion.h1>
              ) : (
                <motion.h2
                  id="contact-heading"
                  variants={rise}
                  className="mt-3 text-3xl leading-[1.08] tracking-tight text-[var(--color-heading)] sm:text-4xl lg:text-5xl"
                >
                  Let&rsquo;s bring your furniture{" "}
                  <span className="italic text-[var(--color-bronze)]">back to life</span>
                </motion.h2>
              )}

              <motion.p
                variants={rise}
                className="cf-supporting-para mt-3.5 max-w-md text-sm leading-relaxed text-[var(--color-paragraph)] sm:text-base"
              >
                Tell us what you need: a repair, a custom build, or expert advice. We&rsquo;ll get
                back to you within 24 hours with a free quote.
              </motion.p>

              <motion.ul variants={rise} className="mt-6 flex flex-col gap-3.5">
                {DETAILS.map((d) => (
                  <li key={d.label}>
                    <DetailRow {...d} />
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={rise} className="mt-6 border-t border-[var(--color-border)] pt-5">
                <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  Connect &amp; Socials
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {SOCIALS.map(({ icon: Icon, label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        title={label}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 text-[var(--color-heading)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-bronze)] hover:bg-[var(--color-bronze)] hover:text-white"
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>

            {/* ================= RIGHT: Form ================= */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]/30 p-5 shadow-[0_15px_40px_-20px_rgba(51,45,39,0.12)] backdrop-blur-sm sm:p-8 lg:col-span-7 lg:p-9"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-busy={loading}
                className="relative flex flex-col gap-4"
              >
                <div className="pb-1">
                  <h3 className="text-xl font-medium text-[var(--color-heading)] sm:text-2xl">
                    Request a free quote
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                    Takes less than a minute. Fields marked * are required.
                  </p>
                </div>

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

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Field id="name" label="Full name" error={errors.name}>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      maxLength={50}
                      value={values.name}
                      onChange={handleChange}
                      disabled={locked}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`${inputBase} ${inputState(errors.name)}`}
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
                      className={`${inputBase} ${inputState(errors.phone)}`}
                    />
                  </Field>
                </div>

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
                      className={`${inputBase} ${inputState(errors.service)} cursor-pointer appearance-none pr-10 ${
                        values.service ? "" : "text-[var(--color-muted)]"
                      }`}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICE_CATEGORIES.map((group) => (
                        <optgroup key={group.category} label={group.category}>
                          {group.items.map((item) => (
                            <option
                              key={item.title}
                              value={item.title}
                              className="text-[var(--color-heading)]"
                            >
                              {item.title}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="Other" className="text-[var(--color-heading)]">
                        Other
                      </option>
                    </select>
                    <FiChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze)]"
                    />
                  </div>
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
                    className={`${inputBase} ${inputState(errors.email)}`}
                  />
                </Field>

                <Field id="message" label="Project details" optional error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={1000}
                    placeholder="Describe the furniture condition or your requirements..."
                    value={values.message}
                    onChange={handleChange}
                    disabled={locked}
                    className={`${inputBase} ${inputState(errors.message)} resize-none`}
                  />
                </Field>

                {status === "error" && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-600"
                  >
                    <FiAlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={locked}
                  title="Send your enquiry and get a free quote"
                  className="group relative mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-button)] px-6 py-3 text-xs font-medium tracking-wide text-[var(--color-button-text)] shadow-md shadow-[var(--color-button)]/10 transition-all duration-300 hover:bg-[var(--color-button-hover)] disabled:cursor-not-allowed disabled:opacity-80 sm:text-sm"
                >
                  {loading ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-button-text)]/30 border-t-[var(--color-button-text)]"
                      />
                      Sending request...
                    </>
                  ) : success ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-button-text)]/30 border-t-[var(--color-button-text)]"
                      />
                      Sent! Redirecting...
                    </>
                  ) : (
                    <>
                      Send message &amp; get quote
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>

                {/* Announces progress to screen readers */}
                <span className="sr-only" role="status" aria-live="polite">
                  {loading ? "Sending your request" : success ? "Request sent" : ""}
                </span>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default ContactSection;