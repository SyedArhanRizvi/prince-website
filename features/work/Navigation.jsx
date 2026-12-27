"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowUpRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PHONE_HREF = "tel:+916398555038";
const WHATSAPP_HREF =
  "https://wa.me/916398555038?text=Hi%2C%20I%20would%20like%20a%20photo%20check%20to%20decide%20between%20repair%20or%20building%20new%20in%20Delhi%20NCR.";

const pad = (n) => String(n).padStart(2, "0");

/* 9 services. href = slug from servicePageData, image = a card image from that page's data. */
const SERVICES = [
  {
    title: "Custom Sofas",
    desc: "L-shaped, Chesterfield, leather and sectional sofas made to your size and fabric.",
    image: "/services/sofa/new/chester-filed-sofa.jpg",
    alt: "Custom Chesterfield sofa made in Delhi NCR",
    type: "New",
    href: "/new-sofa",
  },
  {
    title: "Custom Beds",
    desc: "King, queen and hydraulic storage beds with designer headboards.",
    image: "/services/bed/new/king-size-wooden-bed.jpg",
    alt: "Custom king size wooden bed made in Delhi NCR",
    type: "New",
    href: "/new-bed",
  },
  {
    title: "Highback Chairs",
    desc: "Upholstered, wooden and classic wingback chairs built for your room.",
    image: "/services/highback-chairs/new/highback-arm-chair.jpg",
    alt: "Custom upholstered highback armchair made in Delhi NCR",
    type: "New",
    href: "/new-highback-chair",
  },
  {
    title: "Recliner Chairs",
    desc: "Single-seater, manual and motorised recliners with custom upholstery.",
    image: "/services/recliner/new/single-seater-recliner.jpg",
    alt: "Custom single-seater recliner chair made in Delhi NCR",
    type: "New",
    href: "/new-recliner",
  },
  {
    title: "Dining Chairs",
    desc: "Wooden, cushioned, cane-back and armchair styles to match your table.",
    image: "/services/dining/new/wooden-dining-chair.jpg",
    alt: "Custom solid wooden dining chair made in Delhi NCR",
    type: "New",
    href: "/new-dining-chair",
  },
  {
    title: "Sofa Repair",
    desc: "Foam, springs, frame and fabric restoration for your existing sofa.",
    image: "/services/sofa/repair/complete-sofa-repair.jpg",
    alt: "Complete sofa repair and restoration in Delhi NCR",
    type: "Repair",
    href: "/sofa-repair",
  },
  {
    title: "Bed Repair",
    desc: "Frame, joint, hydraulic lift and headboard repair at your home.",
    image: "/services/bed/repair/complete%20bed%20repair.png",
    alt: "Complete bed repair and restoration in Delhi NCR",
    type: "Repair",
    href: "/bed-repair",
  },
  {
    title: "Recliner Repair",
    desc: "Stuck mechanisms, motors, worn foam and damaged upholstery fixed.",
    image:
      "/services/recliner/repair/Complete%20Recliner%20Repair%20%26%20Restoration.png",
    alt: "Complete recliner repair and restoration in Delhi NCR",
    type: "Repair",
    href: "/recliner-repair",
  },
  {
    title: "Dining Chair Repair",
    desc: "Wobbly legs, loose joints, seat foam and fabric changes for chairs.",
    image:
      "/services/dining/repair/Dining%20Chair%20Restoration_%20Before%20%26%20After.png",
    alt: "Dining chair restoration before and after in Delhi NCR",
    type: "Repair",
    href: "/dining-chair-repair",
  },
];

/* ---------- Service card (compact) ---------- */
function ServiceCard({ item, index }) {
  const isNew = item.type === "New";

  return (
    <li className="reveal">
      <Link
        href={item.href}
        title={item.title}
        aria-label={`${item.title} in Delhi NCR`}
        className="group flex h-full flex-col rounded-2xl border border-[var(--color-heading)]/12 bg-[var(--color-background)] p-2.5 shadow-[0_14px_32px_-26px_rgba(51,45,39,0.4)] transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-[var(--color-bronze)]/50 hover:shadow-[0_22px_44px_-26px_rgba(51,45,39,0.5)]"
      >
        {/* 33% taller than 4:3 (aspect-square) across phones, tablets, and desktops */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[var(--color-surface)]">
          <Image
            src={item.image}
            alt={item.alt}
            title={item.title}
            fill
            quality={85}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 380px"
            className="object-cover object-center"
          />
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[var(--color-background)] px-2.5 py-0.5 font-[family-name:var(--font-heading)] text-sm tabular-nums text-[var(--color-heading)] shadow-sm">
            {pad(index + 1)}
          </span>
          <span
            className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] shadow-sm ${
              isNew
                ? "bg-[var(--color-bronze)] text-[var(--color-background)]"
                : "bg-[var(--color-background)] text-[var(--color-heading)]"
            }`}
          >
            {item.type}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3.5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg leading-tight tracking-tight sm:text-xl">
              {item.title}
            </h3>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-heading)]/20 text-[var(--color-heading)] transition-colors duration-300 group-hover:border-[var(--color-bronze)] group-hover:bg-[var(--color-bronze)] group-hover:text-[var(--color-background)]">
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--color-paragraph)]">
            {item.desc}
          </p>
        </div>
      </Link>
    </li>
  );
}

/* ---------- Section ---------- */
function Navigation() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".head-item", {
          y: 24,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".head", start: "top 85%", once: true },
        });

        const items = gsap.utils.toArray(".reveal");
        gsap.set(items, { y: 40, autoAlpha: 0 });

        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
              clearProps: "transform,opacity,visibility",
            }),
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-labelledby="quick-links-heading"
      className="relative w-full overflow-hidden bg-[color-mix(in_srgb,var(--color-surface),var(--color-border))] py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[var(--color-bronze)]/15 blur-3xl sm:h-[26rem] sm:w-[26rem]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-12">
        {/* ---------- Heading ---------- */}
        <div className="head flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="head-item inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-bronze)]">
              <span className="h-px w-8 bg-[var(--color-bronze)]" />
              Furniture Manufacturing &amp; Restoration &bull; Delhi NCR
            </span>
            <h2
              id="quick-links-heading"
              className="head-item mt-4 text-3xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Custom Furniture Built New or Restored at Your Home
            </h2>
          </div>
          <p className="cf-supporting-para head-item max-w-md text-sm leading-relaxed text-[var(--color-paragraph)] sm:text-base lg:text-right">
            Choose whether you need a made-to-measure piece built from scratch
            at our workshop or full structural repair and re-upholstery for
            furniture you already own across Noida, Ghaziabad, Gurugram, and
            Delhi.
          </p>
        </div>

        {/* ---------- 3 x 3 services ---------- */}
        <nav aria-label="Service quick links" className="mt-8 sm:mt-12">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SERVICES.map((item, i) => (
              <ServiceCard key={item.href} item={item} index={i} />
            ))}
          </ul>
        </nav>

        {/* ---------- Help banner ---------- */}
        <div className="reveal mt-5 rounded-2xl bg-[var(--color-bronze)] p-5 sm:mt-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-7">
          <div className="max-w-2xl">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-background)]/85">
              Honest Assessment &bull; Free Photo Check
            </span>
            <h3 className="mt-2 text-2xl leading-[1.12] tracking-tight !text-[var(--color-background)] sm:text-3xl lg:text-4xl">
              Not sure whether to repair your furniture or build new?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-background)]/90 sm:text-base">
              Send us a photo of your sofa, bed, or chair on WhatsApp or call us
              directly. Our master craftsmen will inspect the frame condition
              and tell you honestly which option saves you more money and lasts
              longer.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center lg:mt-0 lg:shrink-0">
            <a
              href={PHONE_HREF}
              title="Call +91 63985 55038 for a free furniture assessment"
              aria-label="Call +91 63985 55038"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-background)] px-6 py-3 text-xs font-medium text-[var(--color-heading)] transition-colors duration-300 hover:bg-[var(--color-heading)] hover:text-[var(--color-background)] sm:text-sm"
            >
              <FiPhone aria-hidden="true" className="h-4 w-4" />
              Call +91 63985 55038
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              title="Send a photo on WhatsApp for a free repair or new build check"
              aria-label="WhatsApp Photo for furniture assessment"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-xs font-medium text-[var(--color-background)] transition-colors duration-300 hover:bg-[var(--color-background)] hover:text-[var(--color-heading)] sm:text-sm"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
              WhatsApp Photo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Navigation;