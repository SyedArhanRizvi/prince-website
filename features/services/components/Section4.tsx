"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ---------- Types ---------- */
export interface MATERIAL {
  id: string | number;
  title: string;
  para: string;
  imageSrc: string;
  imageAlt?: string;
  highlights?: string[];
}

export interface GUARANTEE {
  value: string;
  unit: string;
  label: string;
  note: string;
}

export interface SECTION_DATA {
  eyebrow: string;
  h2_title: string;
  para: string;
  materials: MATERIAL[];
  guarantee: GUARANTEE;
  ctaLabel?: string;
  ctaHref?: string;
}

type Section4Props = {
  data?: SECTION_DATA;
};

/* ---------- Animation ---------- */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

const lineUp = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};

const rowIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/* ---------- Guarantee seal ---------- */
function Seal({
  guarantee,
  className = "",
}: {
  guarantee: GUARANTEE;
  className?: string;
}) {
  const pathId = useId().replace(/:/g, "");
  const label = guarantee.label.toUpperCase();
  const ring = `${label} • ${label} • `;

  return (
    <div
      className={`relative shrink-0 rounded-full bg-[var(--color-background)] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full motion-safe:animate-[spin_40s_linear_infinite]"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
          />
        </defs>
        <text
          className="fill-[var(--color-bronze)]"
          fontSize="8"
          fontWeight="500"
        >
          <textPath
            href={`#${pathId}`}
            textLength="292"
            lengthAdjust="spacing"
          >
            {ring}
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full border border-[var(--color-bronze)]/40">
        <span className="font-[family-name:var(--font-heading)] text-2xl font-medium leading-none text-[var(--color-heading)] sm:text-3xl lg:text-4xl">
          {guarantee.value}
        </span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-wide text-[var(--color-paragraph)] sm:text-xs">
          {guarantee.unit}
        </span>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */
function Section4({ data }: Section4Props) {
  const materials = data?.materials ?? [];
  const [activeId, setActiveId] = useState<string | number>(
    materials[0]?.id ?? ""
  );
  const active =
    materials.find((m) => m.id === activeId) ?? materials[0];

  /* GSAP curtain reveal for the big image frame (md and up) */
  const frame = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!frame.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: frame.current, start: "top 90%", once: true };

      gsap.set(frame.current, { clipPath: "inset(0% 0% 100% 0% round 24px)" });
      gsap.to(frame.current, {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        duration: 1.4,
        ease: "power3.inOut",
        scrollTrigger: trigger,
      });
      gsap.fromTo(
        zoom.current,
        { scale: 1.16 },
        { scale: 1, duration: 1.9, ease: "power3.out", scrollTrigger: trigger }
      );
    }, frame);

    return () => mm.revert();
  }, [data]);

  if (!data) return null;

  const ctaHref = data.ctaHref ?? "/contact-us";

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label={data.eyebrow}
        className="relative flex w-full items-center overflow-x-clip bg-[var(--color-heading)] py-12 sm:py-16 md:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
          {/* ---------- Centered Header (Eyebrow + H2 + Paragraph below H2) ---------- */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto mb-8 flex max-w-4xl flex-col items-center text-center sm:mb-10"
          >
            <motion.div
              variants={fade}
              className="flex items-center justify-center gap-3 sm:gap-4"
            >
              <span className="h-px w-8 bg-[var(--color-bronze)] sm:w-12" />
              <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-background)]/70 sm:text-xs">
                {data.eyebrow}
              </span>
              <span className="h-px w-8 bg-[var(--color-bronze)] sm:w-12" />
            </motion.div>

            <h2 className="mt-3 text-2xl leading-[1.12] tracking-tight !text-[var(--color-background)] sm:mt-4 sm:text-3xl md:text-3xl lg:text-4xl xl:text-[2.75rem]">
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.span variants={lineUp} className="block">
                  {data.h2_title}
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{
                opacity: 1,
                transition: { duration: 0.9, ease: EASE, delay: 0.25 },
              }}
              viewport={{ once: true, amount: 0.25 }}
              className="cf-supporting-para mt-3 max-w-3xl text-xs leading-relaxed text-[var(--color-background)]/75 sm:text-sm lg:max-w-4xl lg:text-[15px]"
            >
              {data.para}
            </motion.p>
          </motion.div>

          {/* ---------- Content Grid ---------- */}
          <div className="grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-8 md:gap-y-8 lg:gap-x-12 xl:gap-x-16">
            {/* ---------- Materials list + guarantee + CTA ---------- */}
            <div className="flex flex-col justify-between gap-5 md:col-span-6 lg:col-span-5">
              <motion.ul
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="border-b border-[var(--color-background)]/15"
              >
                {materials.map((m) => {
                  const isActive = m.id === active?.id;
                  const panelId = `material-${m.id}`;
                  return (
                    <motion.li
                      key={m.id}
                      variants={rowIn}
                      className="border-t border-[var(--color-background)]/15"
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => setActiveId(m.id)}
                        onMouseEnter={() => setActiveId(m.id)}
                        className="group flex w-full items-center justify-between gap-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:py-4 md:py-3"
                      >
                        <span
                          className={`font-[family-name:var(--font-heading)] text-lg font-medium transition-colors duration-500 sm:text-xl md:text-lg lg:text-xl ${
                            isActive
                              ? "text-[var(--color-background)]"
                              : "text-[var(--color-background)]/55 group-hover:text-[var(--color-background)]/80"
                          }`}
                        >
                          {m.title}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 sm:h-9 sm:w-9 md:h-8 md:w-8 ${
                            isActive
                              ? "border-[var(--color-bronze)] text-[var(--color-bronze)]"
                              : "border-[var(--color-background)]/25 text-[var(--color-background)]/60"
                          }`}
                        >
                          <span className="absolute h-px w-3 bg-current" />
                          <span
                            className={`absolute h-3 w-px bg-current transition-transform duration-500 ${
                              isActive ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        aria-label={m.title}
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="pb-4 sm:pr-10 md:pb-3.5 md:pr-6">
                            <p className="text-xs leading-relaxed text-[var(--color-background)]/75 sm:text-sm">
                              {m.para}
                            </p>

                            {/* Desktop/tablet highlights chips */}
                          

                            {/* Below md: image and chips live inside the row */}
                            <div className="md:hidden">
                              <div className="relative mt-3.5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--color-surface)]">
                                <Image
                                  src={m.imageSrc}
                                  alt={m.imageAlt ?? m.title}
                                  fill
                                  quality={80}
                                  sizes="(max-width: 768px) 100vw, 0px"
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* Guarantee note + CTA */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: EASE },
                }}
                viewport={{ once: true, amount: 0.25 }}
                className="flex flex-col gap-4 pt-1"
              >
                <div className="flex items-center gap-4">
                  <Seal
                    guarantee={data.guarantee}
                    className="h-20 w-20 sm:h-24 sm:w-24 md:hidden"
                  />
                  <p className="max-w-md text-xs leading-relaxed text-[var(--color-background)]/75 sm:text-sm">
                    {data.guarantee.note}
                  </p>
                </div>

                <Link
                  href={ctaHref}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-background)] px-6 py-2.5 text-xs font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-bronze)] hover:text-[var(--color-button-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:w-fit sm:px-7 sm:py-3 sm:text-sm"
                >
                  {data.ctaLabel ?? "Contact now"}
                </Link>
              </motion.div>
            </div>

            {/* ---------- Big image (md and up) ---------- */}
            <div className="relative hidden md:col-span-6 md:block md:h-[min(58svh,500px)] md:self-start lg:col-span-7">
              <div
                ref={frame}
                className="relative h-full w-full overflow-hidden rounded-3xl bg-[var(--color-surface)]"
              >
                <div ref={zoom} className="absolute inset-0">
                  {materials.map((m) => {
                    const isActive = m.id === active?.id;
                    return (
                      <motion.div
                        key={m.id}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 1.07,
                        }}
                        transition={{ duration: 1, ease: EASE }}
                        aria-hidden={!isActive}
                        className="absolute inset-0"
                      >
                        <Image
                          src={'/services/Comfortify 5–10 Years Warranty.png'}
                          alt={m.imageAlt ?? m.title}
                          fill
                          quality={80}
                          sizes="(max-width: 1024px) 50vw, 700px"
                          className="object-cover"
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Guarantee seal overlaps the top left corner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  transition: { duration: 1, ease: EASE, delay: 0.5 },
                }}
                viewport={{ once: true, amount: 0.25 }}
                className="pointer-events-none absolute -left-6 top-6 z-10 md:-left-7 lg:-left-9"
              >
                <Seal
                  guarantee={data.guarantee}
                  className="h-24 w-24 md:h-28 md:w-28 lg:h-32 lg:w-32"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Section4;