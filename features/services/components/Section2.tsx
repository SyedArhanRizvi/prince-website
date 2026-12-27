"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ---------- Types ---------- */
export interface SECTION_DATA {
  eyebrow?: string;
  h2_title?: string;
  para?: string;
  imageSrc?: string;
  imageTitleandAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

type Section2Props = {
  data?: SECTION_DATA;
};

/* ---------- Animation ---------- */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

const lineUp = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};

/* ---------- Image: GSAP curtain reveal ---------- */
function SectionImage({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!frame.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: frame.current, start: "top 85%", once: true };

      gsap.set(frame.current, { clipPath: "inset(0% 0% 100% 0% round 16px)" });
      gsap.to(frame.current, {
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        duration: 1.4,
        ease: "power3.inOut",
        scrollTrigger: trigger,
      });
      gsap.fromTo(
        zoom.current,
        { scale: 1.18 },
        { scale: 1, duration: 1.9, ease: "power3.out", scrollTrigger: trigger }
      );
    }, frame);

    return () => mm.revert();
  }, []);

  return (
    <div className="relative mr-3 mb-3 sm:mr-4 sm:mb-4 lg:mr-5 lg:mb-5">
      {/* Offset outline sits behind the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--color-bronze)]/60 sm:translate-x-4 sm:translate-y-4 lg:translate-x-5 lg:translate-y-5"
      />

      <div
        ref={frame}
        className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-[var(--color-border)] sm:aspect-[5/4] lg:aspect-[4/4.3] lg:max-h-[620px] lg:w-full"
      >
        <div ref={zoom} className="absolute inset-0">
          <Image
            src={src}
            alt={alt}
            title={alt}
            fill
            quality={80}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */
function Section2({ data }: Section2Props) {
  const imageAlt = data?.imageTitleandAlt ?? "";

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label={data?.eyebrow}
        className="relative flex min-h-[100svh] w-full items-center bg-[var(--color-surface)] py-16 sm:py-24 lg:py-28 xl:py-32"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Image */}
            {data?.imageSrc && (
              <div className="min-w-0 lg:col-span-6">
                <SectionImage src={'/services/Comfortify Upholstery Craftsmanship.png'} alt={imageAlt} />
              </div>
            )}

            {/* Text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              className="min-w-0 lg:col-span-6 xl:col-span-6 xl:col-start-7"
            >
              {data?.eyebrow && (
                <motion.div
                  variants={fade}
                  className="flex items-center gap-3 sm:gap-4"
                >
                  <span className="h-px w-8 bg-[var(--color-bronze)] sm:w-14" />
                  <span className="text-xs font-medium tracking-[0.14em] text-[var(--color-bronze)]">
                    {data.eyebrow}
                  </span>
                </motion.div>
              )}

              {data?.h2_title && (
                <h2 className="mt-4 max-w-2xl text-[clamp(1.875rem,3.6vw,3.5rem)] leading-[1.1] tracking-tight sm:mt-5">
                  <span className="block overflow-hidden pb-[0.12em]">
                    <motion.span variants={lineUp} className="block">
                      {data.h2_title}
                    </motion.span>
                  </span>
                </h2>
              )}

              {data?.para && (
                <motion.p
                  variants={fade}
                  className="cf-supporting-para mt-4 max-w-2xl text-[clamp(0.95rem,1.2vw,1.125rem)] leading-relaxed text-[var(--color-paragraph)] sm:mt-5"
                >
                  {data.para}
                </motion.p>
              )}

              {data?.ctaHref && data?.ctaLabel && (
                <motion.div variants={fade} className="mt-7 sm:mt-8">
                  <Link
                    href={data.ctaHref}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-button)] px-7 py-3.5 text-sm font-medium text-[var(--color-button-text)] transition-colors duration-300 hover:bg-[var(--color-button-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:w-auto sm:px-8 sm:text-base"
                  >
                    {data.ctaLabel}
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Section2;