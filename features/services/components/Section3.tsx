"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";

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
const DEFAULT_PHONE = "916398555038";
const DEFAULT_DISPLAY_PHONE = "+91 63985 55038";

/* ---------- Animation ---------- */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const headerStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

const lineUp = {
  hidden: { y: "108%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

const cardIn = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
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
}: {
  card: SERVICE_CARD;
  reversed: boolean;
}) {
  const cleanPhone = (card.phoneNumber ?? DEFAULT_PHONE).replace(/[^\d]/g, "");
  const cleanWhatsApp = (card.whatsappNumber ?? DEFAULT_PHONE).replace(
    /[^\d]/g,
    ""
  );
  const whatsappText = encodeURIComponent(
    `Hello Sophisticate Decor, I would like a quote and site check for ${card.title} in Delhi NCR.`
  );
  const whatsappHref = `https://wa.me/${cleanWhatsApp}?text=${whatsappText}`;

  return (
    <motion.article
      variants={cardIn}
      className={`flex w-full flex-col border border-[var(--color-heading)]/12 transition-colors duration-300 hover:border-[var(--color-bronze)]/50 lg:items-center ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Image: full 338:452 ratio, never cropped */}
      <div className="w-full p-4 sm:p-6 lg:w-auto lg:shrink-0 lg:p-8">
        <div className="mx-auto w-full max-w-[340px] border border-[var(--color-heading)]/10 bg-[var(--color-background)] lg:mx-0 lg:w-[340px] xl:w-[380px] xl:max-w-none">
          {card.imageSrc && (
            <Image
              src={card.imageSrc}
              alt={card.imageAlt ?? card.title}
              title={card.title}
              width={338}
              height={452}
              quality={85}
              sizes="(min-width:1280px) 380px, 340px"
              className="block h-auto w-full"
            />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center px-5 pb-6 sm:px-8 sm:pb-8 lg:px-10 lg:py-10 xl:px-14">
        {card.tag && (
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-bronze)]" />
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze)] sm:text-xs">
              {card.tag}
            </span>
          </div>
        )}

        {card.title && (
          <h3 className="text-2xl leading-[1.15] tracking-tight text-[var(--color-heading)] sm:text-3xl lg:text-4xl">
            {card.title}
          </h3>
        )}

        {card.para && (
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-paragraph)] sm:mt-4 sm:text-base lg:text-lg">
            {card.para}
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--color-heading)]/10 pt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6">
          <a
            href={`tel:+${cleanPhone}`}
            title={`Call ${DEFAULT_DISPLAY_PHONE} for ${card.title}`}
            aria-label={`Call ${DEFAULT_DISPLAY_PHONE} for ${card.title}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--color-heading)] px-5 py-2.5 text-sm font-medium text-[var(--color-background)] transition-opacity duration-200 hover:opacity-90"
          >
            <PhoneIcon />
            <span>Call Now</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            title={`Message on WhatsApp for ${card.title}`}
            aria-label={`Chat on WhatsApp regarding ${card.title}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--color-heading)]/25 bg-[var(--color-background)] px-5 py-2.5 text-sm font-medium text-[var(--color-heading)] transition-colors duration-200 hover:border-[var(--color-bronze)] hover:bg-[var(--color-bronze)] hover:text-white"
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>

          {card.ctaHref && card.ctaLabel && (
            <Link
              href={card.ctaHref}
              title={`${card.ctaLabel} — ${card.title}`}
              className="group/link col-span-2 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-heading)] transition-colors duration-200 hover:text-[var(--color-bronze)] sm:col-span-1 sm:ml-1"
            >
              <span>{card.ctaLabel}</span>
              <ArrowIcon />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Section ---------- */
function Section3({ data }: Section3Props) {
  const cards = data?.cards ?? [];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label={data?.eyebrow}
        className="relative w-full bg-[var(--color-background)] py-12 sm:py-20 lg:py-24"
      >
        {/* Header */}
        <motion.div
          variants={headerStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center sm:px-8 lg:px-10 xl:px-12"
        >
          {data?.eyebrow && (
            <motion.div
              variants={fade}
              className="flex items-center justify-center gap-3 sm:gap-4"
            >
              <span className="h-px w-7 bg-[var(--color-bronze)] sm:w-12" />
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--color-bronze)] sm:text-xs">
                {data.eyebrow}
              </span>
              <span className="h-px w-7 bg-[var(--color-bronze)] sm:w-12" />
            </motion.div>
          )}

          {data?.h2_title && (
            <h2 className="mt-3 text-center text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] tracking-tight sm:mt-5">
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
              className="mx-auto mt-3 max-w-4xl text-center text-sm leading-relaxed text-[var(--color-paragraph)] sm:mt-4 sm:text-base lg:text-lg"
            >
              {data.para}
            </motion.p>
          )}
        </motion.div>

        {/* Cards: one per row, alternating image side on desktop */}
        {cards.length > 0 && (
          <div className="mx-auto mt-8 flex w-full max-w-7xl flex-col gap-5 px-4 sm:mt-12 sm:gap-7 sm:px-8 lg:mt-14 lg:gap-8 lg:px-10 xl:px-12">
            {cards.map((card, index) => (
              <motion.div
                key={card.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
              >
                <ServiceCard card={card} reversed={index % 2 === 1} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </MotionConfig>
  );
}

export default Section3;