"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICE_CATEGORIES = [
  {
    id: "made-to-order-seating",
    eyebrow: "Built From Scratch",
    category: "Custom-Built Comfort Designed Around Your Everyday Life",
    subtitle:
      "Skip standard showroom sizes. Choose your exact dimensions, cushioning firmness, and upholstery while our craftsmen handle the solid wood build.",

    items: [
      {
        title: "New Custom Sofas Made to Your Room Size",
        desc: "Whether you want an L-shape, a deep lounge sofa, or a classic 3-seater, we build it from scratch in your choice of fabric and firmness.",
        href: "/new-sofa",
        image: "/home/s4/Modern Sectional Sofa Showroom Interior.png",
        alt: "New custom-made sofa set in a Delhi NCR living room",
        seoTitle: "New Custom Sofas Made to Order in Delhi NCR",
      },
      {
        title: "New Designer Beds with Stylish Padded Headboards",
        desc: "Full cushioned beds with soft, stylish headboards—built to order with strong wood and high-density foam guarantee.",
        href: "/new-bed",
        image: "/home/s4/Warm Contemporary Bedroom Retreat.png",
        alt: "New designer bed with stylish padded headboard",
        seoTitle: "New Designer Beds & Padded Headboards in Delhi NCR",
      },

      {
        title: "New High-Back Chairs for Daily Relaxing & Reading",
        desc: "Tall, supportive wingback and accent chairs shaped to hold your neck and lower back comfortably for hours.",
        href: "/new-highback-chair",
        image: "/home/s4/Elegant Navy Wingback Reading Nook.png",
        alt: "New highback lounge chair with soft fabric upholstery",
        seoTitle: "New High-Back & Wingback Chairs in Delhi NCR",
      },
      {
        title: "New Dining Chairs Built for Family Meals",
        desc: "Well-balanced dining chairs made in seasoned timber with cushioned seats, leatherette, or natural cane weaving.",
        href: "/new-dining-chair",
        image: "/home/s4/Elegant Walnut Dining Room Setting.png",
        alt: "Set of new dining chairs with cushioned seats",
        seoTitle: "New Dining Chair Sets in Delhi NCR",
      },
      {
        title: "New Manual & Electric Recliners for Home Comfort",
        desc: "Plush single-seaters and home-theatre loungers built with easy push-button or lever mechanisms in breathable fabric or leather.",
        href: "/new-recliner",
        image: "/home/s4/Cosy Recliners in a Modern Living Room.png",
        alt: "New leather recliner chair for living room relaxation",
        seoTitle: "New Manual & Electric Recliners in Delhi NCR",
      },
    ],
  },
  {
    id: "repair-and-makeover",
    eyebrow: "Repair & Makeover",
    category: "Give Your Favorite Seating a Fresh Look & Strong Support",
    subtitle:
      "From refilling flat foam and tightening creaky frames to complete fabric makeovers, our technicians handle all repairs cleanly at your home.",

    items: [
      {
        title: "Sofa Repair, New Foam Filling & Fabric Change",
        desc: "We replace sunk cushions with fresh high-density foam, tighten loose springs, fix weak frames, and put on a brand-new cover.",
        href: "/sofa-repair",
        image: "/home/s4/Before and After Sofa Restoration.png",
        alt: "Technician replacing sofa foam and fabric at home",
        seoTitle: "Sofa Repair, Foam Filling & Fabric Change in Delhi NCR",
      },
      {
        title: "Sofa-Cum-Bed Repair, Folding Hinge & Mattress Fix",
        desc: "If your sofa-cum-bed jams while opening or feels uneven, we fix the folding hinges, channels, and mattress padding cleanly.",
        href: "/sofa-cum-bed-repair",
        image: "/home/s4/Modern Sofa Bed Mechanism Showcase.png",
        alt: "Repaired sofa-cum-bed with smooth folding mechanism",
        seoTitle: "Sofa-Cum-Bed Repair, Hinge & Mattress Fix Delhi NCR",
      },
           {
        title: "Bed Headboard Repair, New Foam & Fabric Change",
        desc: "We replace flat headboard foam, fix torn covers, and refresh bed side-cushioning with neat stitching and new fabric.",
        href: "/bed-repair",
        image: "/home/s4/Headboard Upholstery Before and After.png",
        alt: "Bed headboard foam replacement and fabric makeover",
        seoTitle: "Bed Headboard Repair, Foam Refill & Fabric Change Delhi NCR",
      },
,
      {
        title: "High-Back Chair Repair, Foam Refill & New Cover",
        desc: "Bring back lost back support and fix loose wooden joints with fresh padding and neat stitching that looks showroom-new.",
        href: "/highback-chair-repair",
        image: "/home/s4/Armchair Restoration_ Before and After.png",
        alt: "Restored highback chair with new padding and upholstery",
        seoTitle: "High-Back Chair Repair, Foam Refill & Fabric Change",
      },
          {
        title: "Dining Chair Cushion Repair, New Foam & Fabric Change",
        desc: "We replace flat seat and back foam on your dining chairs and put on fresh fabric, leatherette, or cane covers at home.",
        href: "/dining-chair-repair",
        image: "/home/s4/Dining Chair Restoration_ Before and After.png",
        alt: "Dining chair seat foam replacement and new fabric cover",
        seoTitle: "Dining Chair Cushion Repair, Foam & Fabric Change Delhi NCR",
      },

           {
        title: "Recliner Cushion Repair, New Foam & Leatherette Change",
        desc: "We replace sunk recliner seat and backrest foam, fix peeling leatherette, and put on a fresh fabric cover at home.",
        href: "/recliner-repair",
        image: "/home/s4/Recliner Restoration Before and After.png",
        alt: "Recliner foam replacement and leatherette cover change at home",
        seoTitle: "Recliner Cushion Repair, Foam & Cover Change in Delhi NCR",
      },

,
    ],
  },
];


export default function Section4() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".grid-reveal", {
          y: 20,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: { amount: 0.3, from: "start" },
          clearProps: "transform",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-labelledby="services-heading"
      className="w-full overflow-x-clip bg-[var(--color-background)] pb-12 text-[var(--color-heading)] sm:pb-16 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Top Section Header */}
        <header className="grid-reveal flex flex-col gap-5 border-b border-[var(--color-border)] pb-8 sm:gap-6 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-bronze)] sm:gap-3 sm:tracking-[0.28em]">
              <span className="h-px w-6 bg-[var(--color-bronze)] sm:w-8" />
              OUR CORE SERVICES
            </span>
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-[var(--color-heading)] sm:text-4xl lg:text-5xl lg:leading-[1.08]"
            >
              Sofa, Recliner, Bed &amp; Chair Repair Plus New Custom Crafting
            </h2>
          </div>

          <div className="flex max-w-xl flex-col items-start gap-3.5 lg:max-w-md lg:items-end">
            <p className="cf-supporting-para text-[0.95rem] leading-[1.65] text-[var(--color-paragraph)] sm:text-base lg:text-right">
              Whether you want a brand-new piece built from scratch or your old
              favorite fixed at home in Delhi NCR, we handle both.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--color-heading)] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <FiCheckCircle
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-olive)]"
                />
                Free Home Inspection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCheckCircle
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-olive)]"
                />
                400+ Happy Clients in Delhi NCR
              </span>
            </div>
          </div>
        </header>

        {/* Two Category Grids */}
        <div className="mt-12 space-y-16 sm:mt-14 sm:space-y-20 lg:space-y-24">
          {SERVICE_CATEGORIES.map((group) => (
            <div key={group.id} aria-labelledby={`${group.id}-heading`}>
              {/* Category Header Bar */}
              <div className="grid-reveal flex flex-col justify-between gap-3 border-l-[3px] border-[var(--color-bronze)] pl-4 sm:pl-6 md:flex-row md:items-end md:gap-8">
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-bronze)]">
                    {group.eyebrow}
                  </span>
                  <h3
                    id={`${group.id}-heading`}
                    className="mt-1.5 text-2xl font-semibold leading-snug tracking-tight text-[var(--color-heading)] sm:text-3xl"
                  >
                    {group.category}
                  </h3>
                </div>
                <p className="cf-supporting-para text-[0.95rem] leading-[1.65] text-[var(--color-paragraph)] sm:text-base md:max-w-sm md:text-right lg:max-w-md">
                  {group.subtitle}
                </p>
              </div>

              {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:mt-9 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-10">
                {group.items.map((item) => (
                  <article
                    key={item.href}
                    className="grid-reveal group flex h-full flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)]/45 transition-colors duration-300 hover:border-[var(--color-bronze)] hover:bg-[var(--color-surface)]"
                  >
                    <div className="min-w-0">
                      {/* Sharp Image Frame */}
                      <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] sm:aspect-[4/3]">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          title={item.seoTitle}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      {/* Card Body: Eyebrow, Title, Paragraph */}
                      <div className="p-5 pb-4 sm:p-6 sm:pb-5 lg:p-7 lg:pb-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-bronze)]">
                          {group.eyebrow}
                        </p>
                        <h4 className="mt-2.5 text-xl font-semibold leading-[1.3] tracking-tight text-[var(--color-heading)] sm:text-2xl lg:text-[1.45rem]">
                          {item.title}
                        </h4>
                        <p className="mt-3 text-[0.95rem] leading-[1.65] text-[var(--color-paragraph)] sm:text-base">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Read More Link */}
                    <div className="mt-auto border-t border-[var(--color-border)] px-5 py-4 sm:px-6 lg:px-7">
                      <Link
                        href={item.href}
                        title={item.seoTitle}
                        className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-heading)] transition-colors duration-200 group-hover:text-[var(--color-bronze)] sm:text-[0.8125rem]"
                      >
                        <span>Read More</span>
                        <FiArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}