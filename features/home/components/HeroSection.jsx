"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

function HeroSection() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.14, delayChildren: 0.15 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: EASE },
    },
  };

  return (
    <section className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--color-heading)] px-4 pt-24 pb-14 sm:px-6 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      {/* Background image with slow zoom-in */}
      <motion.div
        initial={{ scale: reduceMotion ? 1 : 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src="/home/s1/hero-banner.jpg"
          alt="Custom sofa and furniture repair by Comfortify in Gurugram, Delhi NCR"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center hidden md:block"
        />
    <Image
          src="/home/s1/hero-mobile-banner.jpg"
          alt="Custom sofa and furniture repair by Comfortify in Gurugram, Delhi NCR"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center block md:hidden"
        />
      </motion.div>

      {/* Overlays for text contrast and readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--color-heading)]/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-heading)]/75 via-[var(--color-heading)]/30 to-[var(--color-heading)]/60"
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        <motion.span
          variants={fadeUp}
          className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-surface)] sm:mb-5 sm:text-xs sm:tracking-[0.28em]"
        >
          Custom Crafting &amp; Doorstep Repair · Delhi NCR
        </motion.span>

        <motion.h1
          variants={fadeUp}
          className="max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight !text-[var(--color-background)] sm:text-5xl sm:leading-[1.08] md:text-[3.4rem] lg:text-6xl xl:text-[4.25rem]"
        >
          Sofa repair &amp; custom sofas in{" "}
          <span className="italic font-normal text-[var(--color-surface)]">
            Gurugram, Delhi NCR
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="cf-supporting-para mt-5 max-w-md text-sm leading-relaxed text-[var(--color-border)] sm:mt-6 sm:max-w-xl sm:text-base md:max-w-2xl md:text-lg"
        >
          Bespoke furniture building and on-site upholstery restoration across
          Delhi NCR tailored to your space for lasting comfort.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-7 sm:mt-9">
          <Link href="/contact-us" className="inline-block">
            <motion.span
              whileHover={reduceMotion ? undefined : { scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-background)] px-6 py-3.5 text-xs font-medium tracking-wide text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] hover:text-[var(--color-button-text)] sm:gap-3 sm:px-8 sm:py-4 sm:text-sm md:text-base"
            >
              Book a Consultation
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;