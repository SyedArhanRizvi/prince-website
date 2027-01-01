"use client";

import Link from "next/link";
import { FiArrowUpRight, FiPhone } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

const PHONE_LABEL = "+91 63985 55038";
const PHONE_HREF = "tel:+916398555038";
const EMAIL = "contact.comfortify@gmail.com";

const SERVICES = [
  { title: "Sofa Repair", desc: "Restore comfort and shape", href: "/sofa-repair" },
  { title: "New Sofa", desc: "Custom-made, built to last", href: "/new-sofa" },
  { title: "Recliner Repair", desc: "Mechanisms, motors and fabric", href: "/recliner-repair" },
  { title: "New Recliner", desc: "Plush, smooth-reclining designs", href: "/new-recliner" },
  { title: "Dining Chair Repair", desc: "Joints, seats and finishes", href: "/dining-chair-repair" },
  { title: "New Dining Chair", desc: "Elegant sets for every table", href: "/new-dining-chair" },
  { title: "Bed Repair", desc: "Headboard, foam and fabric", href: "/bed-repair" },
  { title: "New Bed", desc: "Upholstered, made to order", href: "/new-bed" },
  { title: "High-Back Chair Repair", desc: "Foam refill and new cover", href: "/highback-chair-repair" },
  { title: "New High-Back Chair", desc: "Wingback comfort, custom-made", href: "/new-highback-chair" },
  { title: "Sofa Cum Bed Repair", desc: "Hinge and mechanism fix", href: "/sofa-cum-bed-repair" },
];

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about-us" },
   { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
  { label: "Privacy Policy", href: "/privacy" },
];

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/visit_comfortify.in/" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/share/1KmrvdWeNB/" },
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/916398555038" },
];

function Footer() {
  return (
    <footer className="relative w-full bg-[#332D27] text-[#F4F0E8] border-t border-white/10 pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand & Direct Actions (Col 1-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
           <div>
              <Link
                href="/"
                aria-label="Comfortify  Home"
                className="inline-block transition-opacity duration-300 hover:opacity-90"
              >
                <Image
                  src="/logo2/craftify-white-logo.png"
                  alt="Comfortify  White Logo"
                  title="Comfortify "
                  width={170}
                  height={48}
                  className="h-10 w-auto object-contain sm:h-12"
                />
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D6CCBE]/80">
                Master furniture repair, restoration, and bespoke custom craftsmanship built to endure across generations.
              </p>
            </div>

            {/* Direct Call & WhatsApp Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full bg-[#9B795B] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-[#F4F0E8] hover:text-[#332D27]"
              >
                <FiPhone className="h-3.5 w-3.5" />
                Call ({PHONE_LABEL})
              </a>
              <a
                href="https://wa.me/916398555038"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-medium text-[#F4F0E8] transition-colors duration-300 hover:bg-white/10 hover:border-[#9B795B]"
              >
                <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Services Links (Col 5-8) */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9B795B]">
              Our Craft & Services
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SERVICES.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="group flex flex-col transition-colors duration-300 hover:text-[#9B795B]"
                  >
                    <span className="text-sm font-medium text-[#F4F0E8] group-hover:text-[#9B795B] flex items-center gap-1">
                      {service.title}
                      <FiArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-[-2px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </span>
                    <span className="text-[11px] text-[#D6CCBE]/60 truncate">
                      {service.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#9B795B]">
              Sofa Repair by City
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
              {[
                { label: "Sofa Repair in Gurugram", href: "/sofa-repair-in-gurugram" },
                { label: "Sofa Repair in Noida", href: "/sofa-repair-in-noida" },
                { label: "Sofa Repair in Greater Noida", href: "/sofa-repair-in-greater-noida" },
                { label: "Sofa Repair in Ghaziabad", href: "/sofa-repair-in-ghaziabad" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-[#F4F0E8]/90 transition-colors duration-300 hover:text-[#9B795B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation & Direct Email (Col 9-12) */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9B795B]">
                Navigation & Legal
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-[#F4F0E8]/90 transition-colors duration-300 hover:text-[#9B795B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Email Contact */}
            <div className="mt-8 lg:mt-0">
              <span className="text-[11px] uppercase tracking-wider text-[#D6CCBE]/60 block mb-1">
                 Email
              </span>
              <a
                href={`mailto:${EMAIL}`}
                className="text-sm font-medium text-[#F4F0E8] hover:text-[#9B795B] transition-colors duration-300 break-all"
              >
                {EMAIL}
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Social Handles */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#D6CCBE]/70">
            &copy; Comfortify. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F4F0E8] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9B795B] hover:bg-[#9B795B] hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;