"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ---------- Static data ---------- */
const EASE = [0.22, 1, 0.36, 1];

/* TODO: replace with the client's real number (country code, digits only for WhatsApp) */
const PHONE_DISPLAY = "+91 00000 00000";
const PHONE_TEL = "+910000000000";
const WHATSAPP_NUMBER = "910000000000";
const WHATSAPP_TEXT = "Hi, I'd like to talk about an interior project.";

const CHAPTERS = [
  {
    id: "new",
    eyebrow: "MADE TO ORDER",
    lines: ["Bespoke Sofas, Beds & Chairs", "Crafted From Scratch"],
    text: "Custom-built sofas, motorized recliners, upholstered beds, and dining chairs across Delhi NCR—made to your exact dimensions with seasoned wood, high-density foam, and lasting finishes.",
    points: [
      "100% Custom Sizes & Designs",
      "Kiln-Dried Solid Wood Frames",
      "500+ Luxury Fabrics & Leathers",
    ],
    image: {
      src: "/home/s3/Luxe Interior Design Showroom.jpg",
      alt: "Spacious minimal living room with natural light and warm neutral tones",
      caption: "Space with intention",
    },
    flip: false,
  },
  {
    id: "repairing",
    eyebrow: "REVIVE & RESTORE",
    lines: ["Give Existing Furniture", "a Second Life"],
    text: "Restore sagging cushions, worn upholstery, and recliner mechanisms with doorstep servicing across Delhi, Noida, and Gurgaon—bringing back showroom comfort at a fraction of replacement cost.",
    points: [
      "Hassle-Free Doorstep Service",
      "High-Density Foam & Spring Reset",
      "Recliner & Frame Precision Fix",
    ],
    image: {
      src: "/home/s3/Living Room Sofa Upholstery Repair.jpg",
      alt: "Luxury sofa with fine upholstery and handcrafted detailing",
      caption: "Crafted to last",
    },
    flip: true,
  },
];

/* ---------- Text animation variants ---------- */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

/* Headline lines slide up from behind a mask */
const lineUp = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

/* ---------- Image: GSAP curtain reveal + gentle parallax ---------- */
function StoryImage({ src, alt, caption, className = "" }) {
  const frame = useRef(null);
  const layer = useRef(null);
  const zoom = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: frame.current, start: "top 82%", once: true };

      gsap.set(frame.current, { clipPath: "inset(0% 0% 100% 0% round 16px)" });
      gsap.to(frame.current, {
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        duration: 1.35,
        ease: "power3.inOut",
        scrollTrigger: trigger,
      });

      gsap.fromTo(
        zoom.current,
        { scale: 1.15 },
        { scale: 1, duration: 1.8, ease: "power3.out", scrollTrigger: trigger }
      );

      gsap.fromTo(
        layer.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: frame.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, frame);

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={frame}
      className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-surface)] sm:aspect-[16/11] md:aspect-[4/3] lg:aspect-auto lg:min-h-[560px] xl:min-h-[620px] ${className}`}
    >
      <div ref={layer} className="absolute -inset-y-[8%] inset-x-0">
        <div ref={zoom} className="absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            quality={80}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-heading)]/40 via-transparent to-transparent"
      />

     
    </div>
  );
}

/* ---------- Call + WhatsApp buttons ---------- */
function CtaButtons() {
  const base =
    "group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm";

  return (
    <>
      <a
        href={`tel:${PHONE_TEL}`}
        aria-label={`Call us on ${PHONE_DISPLAY}`}
        className={`${base} bg-[var(--color-button)] text-[var(--color-button-text)] hover:bg-[var(--color-button-hover)]`}
      >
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
        Call us
      </a>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-[var(--color-heading)]/25 text-[var(--color-heading)] hover:border-[var(--color-bronze)] hover:bg-[var(--color-bronze)] hover:text-[var(--color-button-text)]`}
      >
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
        WhatsApp us
      </a>
    </>
  );
}

/* ---------- Text panel that overlaps the photo ---------- */
function ChapterPanel({ chapter, className = "" }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={`relative z-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_24px_50px_-28px_rgba(51,45,39,0.25)] sm:p-8 lg:p-10 xl:p-11 ${className}`}
    >
      <motion.div variants={fade} className="flex items-center gap-3 sm:gap-4">
        <span className="h-px w-8 bg-[var(--color-bronze)] sm:w-12" />
        <span className="text-[11px] font-medium tracking-[0.16em] text-[var(--color-bronze)] sm:text-xs">
          {chapter.eyebrow}
        </span>
      </motion.div>

      <h2 className="mt-4 text-2xl font-semibold leading-[1.14] tracking-tight sm:mt-5 sm:text-3xl md:text-4xl xl:text-[2.75rem]">
        {chapter.lines.map((line) => (
          <span key={line} className="block overflow-hidden pb-[0.1em]">
            <motion.span variants={lineUp} className="block">
              {line}
            </motion.span>
          </span>
        ))}
      </h2>

      <motion.p
        variants={fade}
        className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-paragraph)] sm:mt-5 sm:text-base"
      >
        {chapter.text}
      </motion.p>

   <motion.ul
        variants={fade}
        className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] sm:mt-7"
      >
        {chapter.points.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 py-2.5 sm:gap-3.5 sm:py-3"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--color-bronze)]/50 sm:h-6 sm:w-6">
              <svg
                viewBox="0 0 12 12"
                className="h-2.5 w-2.5 text-[var(--color-bronze)] sm:h-3 sm:w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 6.5l2.2 2.2L9.5 3.8" />
              </svg>
            </span>
            <h3 className="text-xs font-medium leading-snug text-[var(--color-heading)] sm:text-sm md:text-base">
              {point}
            </h3>
          </li>
        ))}
      </motion.ul>

      <motion.div
        variants={fade}
        className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3"
      >
        <CtaButtons />
      </motion.div>
    </motion.div>
  );
}

/* ---------- One chapter = photo + overlapping panel ---------- */
function Chapter({ chapter }) {
  const { flip, image } = chapter;

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
      <StoryImage
        {...image}
        className={
          flip
            ? "lg:col-span-7 lg:col-start-6 lg:row-start-1"
            : "lg:col-span-7 lg:col-start-1 lg:row-start-1"
        }
      />

      <ChapterPanel
        chapter={chapter}
        className={`mx-3 -mt-4 sm:mx-6 md:-mt-16 lg:col-span-6 lg:row-start-1 lg:mx-0 lg:mt-0 ${
          flip ? "lg:col-start-1" : "lg:col-start-7"
        }`}
      />
    </article>
  );
}

/* ---------- Section ---------- */
function Section3() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Our design story"
        className="relative w-full overflow-hidden bg-[var(--color-background)] pb-16 sm:pb-24 lg:pb-32"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col gap-16 sm:gap-24 lg:gap-36">
            {CHAPTERS.map((chapter) => (
              <Chapter key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Section3;