"use client";

import { useId, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "framer-motion";

/* ---------- Types ---------- */
export interface SERVICE_CARD {
  id: string | number;
  title: string;
  para: string;
  imageSrc: string;
  imageAlt?: string;
  tag?: string;
  ctaLabel?: string;
  ctaHref?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
}

export interface SECTION_DATA {
  eyebrow?: string;
  h2_title?: string;
  para?: string;
  cards?: SERVICE_CARD[];
}

type Section3Props = {
  data?: SECTION_DATA;
};

/* ---------- Constants ---------- */
const BRAND = "Sophisticate Decor";
const DEFAULT_PHONE = "916398555038";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ---------- Animation variants ---------- */
const headerStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

const lineUp: Variants = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

const growX: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
};

/* ---------- Icons ---------- */
function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10h11M11 5.5l4.5 4.5-4.5 4.5" />
    </svg>
  );
}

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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.46 0 .1 5.36.1 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.47-8.4zm-8.48 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.85 9.85 0 0 1-1.51-5.22c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.9 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

/* ---------- Card ---------- */
function ServiceCard({
  card,
  reversed,
  priority,
}: {
  card: SERVICE_CARD;
  reversed: boolean;
  priority: boolean;
}) {
  const reduce = useReducedMotion();
  const titleId = useId();

  /* Cursor-follow spotlight (mouse only, no cost on touch) */
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(155,121,91,0.12), transparent 70%)`;

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const cleanPhone = (card.phoneNumber ?? DEFAULT_PHONE).replace(/\D/g, "");
  const cleanWhatsApp = (card.whatsappNumber ?? DEFAULT_PHONE).replace(
    /\D/g,
    ""
  );
  const whatsappText = encodeURIComponent(
    `Hello ${BRAND}, I would like a quote and site check for ${card.title} in Delhi NCR.`
  );
  const whatsappHref = `https://wa.me/${cleanWhatsApp}?text=${whatsappText}`;

  const imageAlt =
    card.imageAlt ?? `${card.title} by ${BRAND} in Delhi NCR`;

  /* Per-card choreography */
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 36 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: EASE,
        when: "beforeChildren",
        staggerChildren: 0.09,
      },
    },
  };

  const imageReveal: Variants = {
    hidden: {
      clipPath: reduce
        ? "inset(0% 0% 0% 0%)"
        : reversed
        ? "inset(0% 0% 0% 100%)"
        : "inset(0% 100% 0% 0%)",
    },
    show: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { duration: 1.1, ease: EASE },
    },
  };

  const imageSettle: Variants = {
    hidden: { scale: reduce ? 1 : 1.12 },
    show: { scale: 1, transition: { duration: 1.4, ease: EASE } },
  };

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  /* Offset bronze frame sits behind the image, flips with the layout */
  const frameOffset = reversed
    ? "-translate-x-2.5 translate-y-2.5 sm:-translate-x-3 sm:translate-y-3 group-hover/card:-translate-x-3.5 group-hover/card:translate-y-3.5 sm:group-hover/card:-translate-x-4 sm:group-hover/card:translate-y-4"
    : "translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 group-hover/card:translate-x-3.5 group-hover/card:translate-y-3.5 sm:group-hover/card:translate-x-4 sm:group-hover/card:translate-y-4";

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      onPointerMove={onPointerMove}
      aria-labelledby={titleId}
      className={`group/card relative flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] transition-[border-color,box-shadow] duration-500 hover:border-[var(--color-bronze)]/60 hover:shadow-[0_30px_60px_-30px_rgba(51,45,39,0.35)] lg:items-center ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ backgroundImage: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
      />

      {/* Bronze accent bar that grows on hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 z-10 h-[3px] w-0 bg-[var(--color-bronze)] transition-[width] duration-700 ease-out group-hover/card:w-full ${
          reversed ? "right-0" : "left-0"
        }`}
      />

      {/* Image block: full 338:452 ratio, never cropped */}
      <div className="relative z-10 w-full p-5 sm:p-8 lg:w-auto lg:shrink-0 lg:p-10">
        <div className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:w-[340px] xl:w-[380px] xl:max-w-none">
          {/* Offset frame */}
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-2xl border border-[var(--color-bronze)]/60 transition-transform duration-700 ease-out ${frameOffset}`}
          />

          {/* Image with curtain reveal */}
          <motion.div
            variants={imageReveal}
            className="relative overflow-hidden rounded-2xl bg-[var(--color-surface)]"
          >
            <motion.div variants={imageSettle}>
              {card.imageSrc && (
                <Image
                  src={card.imageSrc}
                  alt={imageAlt}
                  title={card.title}
                  width={338}
                  height={452}
                  quality={85}
                  priority={priority}
                  loading={priority ? "eager" : "lazy"}
                  sizes="(min-width:1280px) 380px, (min-width:1024px) 340px, (min-width:640px) 340px, 90vw"
                  className="block h-auto w-full transition-transform duration-[1200ms] ease-out group-hover/card:scale-[1.03]"
                />
              )}
            </motion.div>
          </motion.div>

          {/* Tag badge pinned to the image */}
          {card.tag && (
            <motion.span
              variants={rise}
              className={`absolute top-3 z-10 inline-flex items-center gap-2 rounded-full bg-[var(--color-background)]/95 px-3 py-1.5 text-xs font-medium text-[var(--color-heading)] shadow-sm backdrop-blur-sm ${
                reversed ? "right-3" : "left-3"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze)]"
              />
              {card.tag}
            </motion.span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-7 pt-2 sm:px-8 sm:pb-9 lg:px-6 lg:py-10 xl:px-12">
        {card.title && (
          <motion.h3
            id={titleId}
            variants={rise}
            className="text-2xl leading-[1.15] tracking-tight text-[var(--color-heading)] sm:text-3xl lg:text-4xl"
          >
            {card.title}
          </motion.h3>
        )}

        {card.para && (
          <motion.p
            variants={rise}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paragraph)] sm:mt-4 sm:text-base lg:text-lg"
          >
            {card.para}
          </motion.p>
        )}

        {/* Divider draws in */}
        <motion.span
          aria-hidden="true"
          variants={growX}
          className={`mt-6 block h-px w-full bg-[var(--color-border)] sm:mt-7 ${
            reversed ? "origin-right" : "origin-left"
          }`}
        />

        <motion.div
          variants={rise}
          className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
        >
          <a
            href={`tel:+${cleanPhone}`}
            title={`Call ${BRAND} for ${card.title}`}
            aria-label={`Call ${BRAND} for ${card.title}`}
            className="group/btn relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--color-button)] px-5 py-2.5 text-sm font-medium text-[var(--color-button-text)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] active:translate-y-0"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[var(--color-button-hover)] transition-transform duration-500 ease-out group-hover/btn:translate-x-0"
            />
            <span className="relative z-10 inline-flex items-center gap-2">
              <PhoneIcon />
              Call now
            </span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            title={`Get a quote for ${card.title} on WhatsApp`}
            aria-label={`Chat on WhatsApp about ${card.title} (opens in a new tab)`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--color-heading)]/25 bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--color-heading)] transition-[transform,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-olive)] hover:bg-[var(--color-olive)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] active:translate-y-0"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>

          {card.ctaHref && card.ctaLabel && (
            <Link
              href={card.ctaHref}
              title={`${card.ctaLabel}: ${card.title}`}
              aria-label={`${card.ctaLabel}: ${card.title}`}
              className="group/link relative col-span-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--color-heading)] transition-colors duration-200 hover:text-[var(--color-bronze)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-bronze)] sm:col-span-1 sm:ml-1"
            >
              <span className="relative">
                {card.ctaLabel}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[var(--color-bronze)] transition-transform duration-300 group-hover/link:scale-x-100"
                />
              </span>
              <ArrowIcon />
            </Link>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}

/* ---------- Section ---------- */
function Section3({ data }: Section3Props) {
  const cards = data?.cards ?? [];
  const headingId = useId();

  /* Structured data for the service list (SEO) */
  const jsonLd =
    cards.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: data?.h2_title ?? `${BRAND} services`,
          itemListElement: cards.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: c.title,
              description: c.para,
              provider: { "@type": "LocalBusiness", name: BRAND },
              areaServed: "Delhi NCR",
            },
          })),
        }
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby={data?.h2_title ? headingId : undefined}
        aria-label={data?.h2_title ? undefined : data?.eyebrow}
        className="relative w-full overflow-hidden bg-[var(--color-background)] py-14 sm:py-20 lg:py-28"
      >
        {/* Soft ambient wash behind the content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-[var(--color-surface)]/60 blur-3xl"
        />

        {/* Header */}
        <motion.div
          variants={headerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-8 lg:px-10 xl:px-12"
        >
          {data?.eyebrow && (
            <motion.div
              variants={fade}
              className="flex items-center justify-center gap-3 sm:gap-4"
            >
              <motion.span
                variants={growX}
                className="h-px w-7 origin-right bg-[var(--color-bronze)] sm:w-12"
              />
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze)] sm:text-xs">
                {data.eyebrow}
              </span>
              <motion.span
                variants={growX}
                className="h-px w-7 origin-left bg-[var(--color-bronze)] sm:w-12"
              />
            </motion.div>
          )}

          {data?.h2_title && (
            <h2
              id={headingId}
              className="mt-3 text-center text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] tracking-tight sm:mt-5"
            >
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
              className="cf-supporting-para mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-[var(--color-paragraph)] sm:mt-4 sm:text-base lg:text-lg"
            >
              {data.para}
            </motion.p>
          )}
        </motion.div>

        {/* Cards: one per row, alternating image side on desktop */}
        {cards.length > 0 && (
          <ul
            role="list"
            className="relative mx-auto mt-10 flex w-full max-w-7xl flex-col gap-6 px-4 sm:mt-14 sm:gap-8 sm:px-8 lg:mt-16 lg:gap-10 lg:px-10 xl:px-12"
          >
            {cards.map((card, index) => (
              <li key={card.id} className="list-none">
                <ServiceCard
                  card={card}
                  reversed={index % 2 === 1}
                  priority={index === 0 && false}
                />
              </li>
            ))}
          </ul>
        )}

        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </section>
    </MotionConfig>
  );
}

export default Section3;