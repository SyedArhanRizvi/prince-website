"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiAward,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiHome,
  FiMapPin,
  FiPhone,
  FiShield,
  FiThumbsUp,
  FiTool,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import ContactSection from "@/components/Form/ContactSection";
import Faqs from "../services/components/Faqs";
import Navigation from "../work/Navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Static data (Comfortify) ---------- */
const EASE = [0.22, 1, 0.36, 1];

const BRAND_NAME = "Comfortify";
const PHONE_LABEL = "+91 63985 55038";
const PHONE_HREF = "tel:+916398555038";
const EMAIL = "contact.comfortify@gmail.com";
const WHATSAPP_HREF =
  "https://wa.me/916398555038?text=Hi%20Comfortify%2C%20I%20would%20like%20to%20enquire%20about%20furniture%20repair%20or%20custom%20furniture.";

const ADDRESS_SHORT = "Near Sikandarpur Metro Station, Sikandarpur, Gurugram";

const HERO_IMAGE = "/photo-gallery/gallery_image3.jpeg";
const DIFFERENT_IMAGE = "/photo-gallery/gallery_image8.jpeg";

const SERVICES = [
  "Sofa Repair",
  "New Sofa",
  "Sofa Cum Bed Repair",
  "New Sofa Cum Bed",
  "Bed Repair",
  "New Bed",
  "Recliner Repair",
  "New Recliner",
  "Highback Chair Repair",
  "New Highback Chair",
  "Dining Chair Repair",
  "New Dining Chair",
  "Other",
];

const STATS = [
  {
    value: 15,
    suffix: "+",
    title: "Years of Experience",
    desc: "Hands-on upholstery, carpentry, and custom furniture making from our Gurugram workshop.",
  },
  {
    value: 400,
    suffix: "+",
    title: "Satisfied Clients",
    desc: "Homeowners in Sikandarpur, DLF, Gurugram, and Delhi NCR who trust our workmanship.",
  },
  {
    value: 250,
    suffix: "+",
    title: "Projects Completed",
    desc: "Sofa makeovers, hydraulic bed repairs, recliner restorations, and bespoke furniture sets.",
  },
  {
    value: 5,
    suffix: "",
    title: "Cities Covered",
    desc: "Doorstep inspection, pickup, and delivery across Gurugram, Delhi, Noida, Ghaziabad, and Greater Noida.",
  },
];

const CITIES = [
  "Gurugram (Sikandarpur)",
  "Delhi",
  "Noida",
  "Ghaziabad",
  "Greater Noida",
];

// "Why choose us"
const REASONS = [
  {
    icon: FiAward,
    title: "15+ Years of Craft",
    desc: "Experienced craftsmen skilled in sofa repair, recliner mechanisms, wooden bed frames, and custom upholstery.",
  },
  {
    icon: FiTool,
    title: "Own Sikandarpur Workshop",
    desc: "Located near Sikandarpur Metro Station, Gurugram—direct quality control with zero middlemen.",
  },
  {
    icon: FiShield,
    title: "Written Warranty",
    desc: "Every restoration, foam replacement, and new custom piece comes with a clear written warranty.",
  },
  {
    icon: FiHome,
    title: "Free Home Inspection",
    desc: "Our team visits your home anywhere in Gurugram or Delhi NCR to check fabric, foam, and frame condition for free.",
  },
  {
    icon: FiClock,
    title: "On-Time Delivery",
    desc: "Realistic timelines agreed upfront so your living room or bedroom isn't left waiting.",
  },
  {
    icon: FiThumbsUp,
    title: "400+ Happy Clients",
    desc: "Trusted by families across Sikandarpur, DLF Phase 1–3, MG Road, Golf Course Road, and Delhi NCR.",
  },
];

/* ---------- Animation variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const viewport = { once: true, amount: 0.2 };

/* ---------- Form helpers ---------- */
const INITIAL = { name: "", phone: "", service: "", message: "", company: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^\+?[\d\s-]{10,15}$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number.";
  if (!v.service) e.service = "Please choose a service.";
  return e;
}

// Replace with your real submit logic (API route, Formspree, etc.)
async function sendEnquiry(data) {
  // const res = await fetch("/api/contact", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(data),
  // });
  // if (!res.ok) throw new Error("Request failed");
  await new Promise((r) => setTimeout(r, 1600)); // demo delay
  return data;
}

const inputBase =
  "w-full rounded-xl border bg-[var(--color-background)] px-4 py-3 text-base text-[var(--color-heading)] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-[var(--color-muted)] focus:border-[var(--color-bronze)] focus:ring-4 focus:ring-[var(--color-bronze)]/15 sm:text-[0.95rem]";

const inputState = (error) =>
  error
    ? "border-red-400 focus:border-red-400 focus:ring-red-400/15"
    : "border-[var(--color-border)]";

const formTitle =
  "font-[family-name:var(--font-heading)] font-medium text-[var(--color-heading)]";

/* ---------- Enquiry form ---------- */
function EnquiryForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const successRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading" || values.company) return; // honeypot

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("loading");
    try {
      await sendEnquiry(values);
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setStatus("idle");
  };

  const loading = status === "loading";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          role="status"
          aria-live="polite"
          className="flex min-h-[24rem] flex-col items-center justify-center text-center"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 14,
              delay: 0.1,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-olive)] text-[var(--color-background)]"
          >
            <FiCheck aria-hidden="true" className="h-8 w-8" />
          </motion.span>
          <p
            ref={successRef}
            tabIndex={-1}
            className={`${formTitle} mt-6 text-3xl outline-none`}
          >
            Thank you, {values.name.trim().split(" ")[0]}!
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--color-paragraph)]">
            We received your enquiry for{" "}
            <span className="font-medium text-[var(--color-heading)]">
              {values.service}
            </span>
            . Our team from {BRAND_NAME} will call you within 24 hours.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-7 rounded-full border border-[var(--color-heading)]/25 px-6 py-2.5 text-xs font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-heading)] hover:text-[var(--color-background)] sm:text-sm"
          >
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Enquiry form"
          aria-busy={loading}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-4"
        >
          <div>
            <p className={`${formTitle} text-3xl sm:text-[2rem]`}>
              Get a free quote
            </p>
            <p className="mt-1.5 text-sm text-[var(--color-muted)]">
              Tell us what you need. Or email{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="underline decoration-[var(--color-bronze)]/50 underline-offset-2 hover:text-[var(--color-heading)]"
              >
                {EMAIL}
              </a>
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="about-name"
                className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
              >
                Full name
              </label>
              <input
                id="about-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={values.name}
                onChange={handleChange}
                disabled={loading}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "about-name-error" : undefined}
                className={`${inputBase} ${inputState(errors.name)}`}
              />
              {errors.name && (
                <p
                  id="about-name-error"
                  role="alert"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="about-phone"
                className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
              >
                Phone number
              </label>
              <input
                id="about-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={PHONE_LABEL}
                value={values.phone}
                onChange={handleChange}
                disabled={loading}
                aria-invalid={!!errors.phone}
                aria-describedby={
                  errors.phone ? "about-phone-error" : undefined
                }
                className={`${inputBase} ${inputState(errors.phone)}`}
              />
              {errors.phone && (
                <p
                  id="about-phone-error"
                  role="alert"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="about-service"
              className="mb-1.5 block text-sm font-medium text-[var(--color-heading)]"
            >
              Service you need
            </label>
            <div className="relative">
              <select
                id="about-service"
                name="service"
                value={values.service}
                onChange={handleChange}
                disabled={loading}
                aria-invalid={!!errors.service}
                aria-describedby={
                  errors.service ? "about-service-error" : undefined
                }
                className={`${inputBase} ${inputState(errors.service)} cursor-pointer appearance-none pr-11 ${
                  values.service ? "" : "text-[var(--color-muted)]"
                }`}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICES.map((s) => (
                  <option
                    key={s}
                    value={s}
                    className="text-[var(--color-heading)]"
                  >
                    {s}
                  </option>
                ))}
              </select>
              <FiChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-bronze)]"
              />
            </div>
            {errors.service && (
              <p
                id="about-service-error"
                role="alert"
                className="mt-1 text-xs text-red-500"
              >
                {errors.service}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="about-message"
              className="mb-1.5 flex items-center justify-between text-sm font-medium text-[var(--color-heading)]"
            >
              Message
              <span className="text-xs font-normal text-[var(--color-muted)]">
                Optional
              </span>
            </label>
            <textarea
              id="about-message"
              name="message"
              rows={3}
              placeholder="Describe your furniture or what you want built..."
              value={values.message}
              onChange={handleChange}
              disabled={loading}
              className={`${inputBase} ${inputState()} resize-none`}
            />
          </div>

          {status === "error" && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              <FiAlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              Something went wrong. Please try again or call us directly.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-button)] px-6 py-3.5 text-sm font-medium text-[var(--color-button-text)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] disabled:cursor-not-allowed disabled:opacity-80"
          >
            {loading ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--color-button-text)]/30 border-t-[var(--color-button-text)]"
                />
                Sending...
              </>
            ) : (
              <>
                Send Enquiry
                <FiArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ---------- SECTION 1: Hero (h1) ---------- */
function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-bg", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-labelledby="about-hero-heading"
      className="relative isolate w-full overflow-hidden bg-[var(--color-heading)]"
    >
      <div className="hero-bg absolute inset-x-0 -top-[15%] -z-20 h-[130%] will-change-transform">
        <Image
          src={HERO_IMAGE}
          alt="Comfortify furniture repair and custom upholstery workshop in Sikandarpur, Gurugram"
          title="About Comfortify — Near Sikandarpur Metro Station, Gurugram"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--color-heading)]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--color-heading)]/85 via-[var(--color-heading)]/35 to-transparent"
      />

      <div className="mx-auto grid min-h-[100svh] w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-12 lg:pb-20">
        {/* LEFT: title, paragraph, location badge, 2 CTAs */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-2xl flex-col items-start"
        >
          <motion.span
            variants={rise}
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[color-mix(in_srgb,var(--color-bronze),white_35%)]"
          >
            <span className="h-px w-8 bg-current" />
            About Comfortify
          </motion.span>

          <motion.h1
            id="about-hero-heading"
            variants={rise}
            className="mt-5 text-4xl leading-[1.05] tracking-tight !text-[var(--color-background)] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Crafting &amp; restoring furniture in{" "}
            <span className="italic text-[color-mix(in_srgb,var(--color-bronze),white_35%)]">
              Gurugram, Delhi NCR
            </span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="cf-supporting-para mt-5 max-w-xl text-base leading-relaxed text-[var(--color-border)] sm:text-lg"
          >
            Based in Sikandarpur, Gurugram—right near Sikandarpur Metro
            Station—Comfortify has spent over 15 years repairing and building
            custom sofas, beds, recliners, and dining chairs for homes across
            Delhi NCR. Call us for a free home inspection and clear quote.
          </motion.p>

          <motion.p
            variants={rise}
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[var(--color-background)]/85 sm:text-sm"
          >
            <FiMapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[color-mix(in_srgb,var(--color-bronze),white_35%)]"
            />
            {ADDRESS_SHORT}
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-background)] px-6 py-3.5 text-xs font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-bronze)] hover:text-[var(--color-button-text)] sm:text-sm"
            >
              <FiPhone aria-hidden="true" className="h-4 w-4" />
              Call {PHONE_LABEL}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-xs font-medium text-[var(--color-background)] transition-colors duration-300 hover:bg-[var(--color-background)] hover:text-[var(--color-heading)] sm:text-sm"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT: enquiry form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          className="relative w-full rounded-[1.75rem] border border-white/20 bg-[var(--color-background)]/95 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md sm:rounded-[2rem] sm:p-8 lg:ml-auto lg:max-w-[28rem]"
        >
          <EnquiryForm />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Count-up counter ---------- */
function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;

    if (reduceMotion) {
      node.textContent = String(to);
      return;
    }

    const controls = animate(0, to, {
      duration: 2,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

/* ---------- Shared section heading ---------- */
function SectionHead({ id, eyebrow, children, text, center = true }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`flex max-w-3xl flex-col ${center ? "mx-auto items-center text-center" : "items-start"}`}
    >
      <motion.span
        variants={rise}
        className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-bronze)]"
      >
        <span className="h-px w-8 bg-[var(--color-bronze)]" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-[var(--color-bronze)]" />}
      </motion.span>

      <motion.h2
        id={id}
        variants={rise}
        className="mt-4 text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
      >
        {children}
      </motion.h2>

      {text && (
        <motion.p
          variants={rise}
          className="cf-supporting-para mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-paragraph)] sm:text-lg"
        >
          {text}
        </motion.p>
      )}
    </motion.div>
  );
}

/* ---------- SECTION 2: Experience + Cities (h2 > h3) ---------- */
function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="relative w-full overflow-hidden bg-[var(--color-background)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHead
          id="experience-heading"
          eyebrow="Our Experience"
          text="Our numbers come from years of honest work and happy homes across Sikandarpur, Gurugram, and Delhi NCR."
        >
          Built on trust,{" "}
          <span className="italic text-[var(--color-bronze)]">crafted</span>{" "}
          with care
        </SectionHead>

        {/* Stats */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <motion.li
              key={s.title}
              variants={rise}
              className="flex flex-col rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(51,45,39,0.35)] sm:rounded-[2rem] sm:p-7"
            >
              <span className="font-[family-name:var(--font-heading)] text-6xl font-medium leading-none text-[var(--color-heading)] sm:text-7xl">
                <Counter to={s.value} suffix={s.suffix} />
              </span>
              <h3 className="mt-6 font-[family-name:var(--font-body)] text-base font-semibold text-[var(--color-heading)]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-paragraph)]">
                {s.desc}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Cities */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 flex flex-col items-center text-center sm:mt-20"
        >
          <motion.h2
            variants={rise}
            className="text-3xl leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
          >
            Cities We{" "}
            <span className="italic text-[var(--color-bronze)]">Serve</span>
          </motion.h2>

          <ul className="mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {CITIES.map((city) => (
              <motion.li
                key={city}
                variants={rise}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-5 py-2.5 text-sm font-medium text-[var(--color-heading)] transition-colors duration-300 hover:border-[var(--color-bronze)] hover:bg-[var(--color-bronze)] hover:text-[var(--color-button-text)] sm:px-6 sm:text-base"
              >
                <FiMapPin aria-hidden="true" className="h-4 w-4" />
                {city}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- SECTION 3: What makes us different ---------- */
function Different() {
  return (
    <section
      aria-labelledby="different-heading"
      className="relative flex w-full items-center overflow-hidden bg-[var(--color-surface)]/60 py-12 sm:py-16 md:min-h-[100svh] md:py-10 lg:h-[100svh] lg:min-h-[34rem] lg:py-0"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 md:gap-6 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* LEFT: image */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 1, ease: EASE }}
          className="relative lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-[2rem] border border-[var(--color-bronze)]/40 sm:block"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-[var(--color-surface)] sm:rounded-[2rem] md:aspect-auto md:h-[34svh] lg:h-[68svh] lg:max-h-[38rem]">
            <Image
              src={DIFFERENT_IMAGE}
              alt="Finished sofa from Comfortify's workshop near Sikandarpur Metro Station, Gurugram"
              title="Comfortify Workshop — Sikandarpur, Gurugram"
              fill
              quality={85}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-background)] px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-heading)] shadow-sm sm:bottom-5 sm:left-5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze)]" />
              Workshop in Sikandarpur, Gurugram
            </span>
          </div>
        </motion.div>

        {/* RIGHT: eyebrow, h2, paragraph, CTAs */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="flex flex-col items-start lg:col-span-6"
        >
          <motion.span
            variants={rise}
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-bronze)]"
          >
            <span className="h-px w-8 bg-[var(--color-bronze)]" />
            What Makes Us Different
          </motion.span>

          <motion.h2
            id="different-heading"
            variants={rise}
            className="mt-3 text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-6xl"
          >
            Not just another{" "}
            <span className="italic text-[var(--color-bronze)]">furniture</span>{" "}
            shop
          </motion.h2>

          <motion.p
            variants={rise}
            className="cf-supporting-para mt-4 max-w-xl text-base leading-relaxed text-[var(--color-paragraph)] lg:text-[1.05rem]"
          >
            Most local shops just take a rough guess over the phone or outsource
            your furniture to someone else. At Comfortify, everything happens in
            our own workshop near Sikandarpur Metro Station, Gurugram. We visit
            your home for a free inspection, give you a clear fixed quote, and
            tell you honestly whether a repair makes more sense than buying
            new—backed by a written warranty and free pickup and delivery.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-button)] px-6 py-3 text-xs font-medium text-[var(--color-button-text)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] sm:text-sm"
            >
              <FiPhone aria-hidden="true" className="h-4 w-4" />
              Call Us
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-heading)]/25 px-6 py-3 text-xs font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-heading)] hover:text-[var(--color-background)] sm:text-sm"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- SECTION 4: Why choose us (h2 > h3) ---------- */
function WhyChoose() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative w-full overflow-hidden bg-[var(--color-background)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHead
          id="why-heading"
          eyebrow="Why Choose Us"
          text="Six reasons homes across Sikandarpur, Gurugram, and Delhi NCR trust Comfortify with their furniture."
        >
          Why you should{" "}
          <span className="italic text-[var(--color-bronze)]">choose</span> us
        </SectionHead>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <motion.li
              key={title}
              variants={rise}
              className="group flex flex-col rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-[translate,box-shadow,background-color] duration-500 hover:-translate-y-1 hover:bg-[#FAF8F4] hover:shadow-[0_24px_50px_-28px_rgba(51,45,39,0.35)] sm:rounded-[2rem] sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-background)] text-[var(--color-bronze)] transition-colors duration-300 group-hover:bg-[var(--color-bronze)] group-hover:text-[var(--color-button-text)]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl leading-tight tracking-tight sm:text-[1.65rem]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paragraph)]">
                {desc}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
function About() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <Experience />
        <Different />
        <WhyChoose />
        <Navigation />
        <ContactSection />
        <Faqs />
      </main>
    </MotionConfig>
  );
}

export default About;