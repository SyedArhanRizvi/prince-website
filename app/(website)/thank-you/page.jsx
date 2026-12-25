"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiPhone } from "react-icons/fi";

/* ---------- Config ---------- */
const REDIRECT_SECONDS = 5;
const HOME_PATH = "/";
const PHONE_LABEL = "+91 63985 55038";
const PHONE_HREF = "tel:+916398555038";

const EASE = [0.22, 1, 0.36, 1];

/* Countdown ring geometry */
const RING_RADIUS = 28;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/* ---------- Animation variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const rise = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/* ---------- Page ---------- */
function ThankYouPage() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);

  // Warm up the home route so the redirect feels instant
  useEffect(() => {
    router.prefetch(HOME_PATH);
  }, [router]);

  // Tick down once per second, then redirect.
  // replace() keeps this page out of history so Back doesn't loop here.
  useEffect(() => {
    if (seconds <= 0) {
      router.replace(HOME_PATH);
      return;
    }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds, router]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative flex min-h-[calc(100svh-5rem)] w-full items-center justify-center overflow-hidden bg-[var(--color-background)] px-5 py-14 sm:px-8 sm:py-20">
        {/* Soft ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-surface)]/70 blur-3xl sm:h-[560px] sm:w-[560px]"
        />

        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          aria-labelledby="thank-you-heading"
          className="relative w-full max-w-xl rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-6 text-center shadow-[0_20px_50px_-25px_rgba(51,45,39,0.2)] backdrop-blur-sm sm:p-10"
        >
          {/* Success mark with expanding ring */}
          <motion.div variants={rise} className="flex justify-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.8, opacity: 0.6 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, repeatDelay: 0.4 }}
                className="absolute inset-0 rounded-full border border-[var(--color-olive)]"
              />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.25 }}
                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-olive)] text-[var(--color-background)]"
              >
                <FiCheck aria-hidden="true" className="h-9 w-9" strokeWidth={2.5} />
              </motion.span>
            </div>
          </motion.div>

          <motion.h1
            id="thank-you-heading"
            variants={rise}
            className="mt-7 text-4xl leading-[1.08] tracking-tight text-[var(--color-heading)] sm:text-5xl"
          >
            Thank you!
          </motion.h1>

          <motion.p
            variants={rise}
            className="cf-supporting-para mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--color-paragraph)] sm:text-lg"
          >
            Your enquiry has been received. We will connect with you shortly to discuss your
            requirements and share a free quote.
          </motion.p>

          {/* Countdown */}
          <motion.div
            variants={rise}
            className="mt-8 flex flex-col items-center gap-3 border-t border-[var(--color-border)] pt-7"
          >
            <div className="relative flex h-[72px] w-[72px] items-center justify-center" aria-hidden="true">
              <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r={RING_RADIUS}
                  fill="none"
                  strokeWidth="3"
                  className="stroke-[var(--color-border)]"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r={RING_RADIUS}
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_LENGTH}
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: RING_LENGTH }}
                  transition={{ duration: REDIRECT_SECONDS, ease: "linear" }}
                  className="stroke-[var(--color-bronze)]"
                />
              </svg>
              <span className="text-2xl font-medium tabular-nums text-[var(--color-heading)] font-[family-name:var(--font-heading)]">
                {Math.max(seconds, 0)}
              </span>
            </div>

            <p className="text-sm text-[var(--color-muted)]" aria-hidden="true">
              Taking you back to the home page in{" "}
              <span className="font-medium tabular-nums text-[var(--color-heading)]">
                {Math.max(seconds, 0)}s
              </span>
            </p>

            {/* Single calm announcement for screen readers (no per-second chatter) */}
            <p className="sr-only" role="status">
              You will be redirected to the home page in {REDIRECT_SECONDS} seconds.
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            variants={rise}
            className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center"
          >
            <Link
              href={HOME_PATH}
              replace
              title="Go to the home page now"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-button)] px-7 py-3 text-sm font-medium tracking-wide text-[var(--color-button-text)] shadow-md shadow-[var(--color-button)]/10 transition-colors duration-300 hover:bg-[var(--color-button-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)]"
            >
              Go to home now
              <FiArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href={PHONE_HREF}
              title={`Call us on ${PHONE_LABEL}`}
              aria-label={`Call us on ${PHONE_LABEL}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--color-heading)]/25 px-7 py-3 text-sm font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-heading)] hover:text-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)]"
            >
              <FiPhone aria-hidden="true" className="h-4 w-4" />
              Call us
            </a>
          </motion.div>
        </motion.section>
      </main>
    </MotionConfig>
  );
}

export default ThankYouPage;