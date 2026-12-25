/* ---------- Shared SEO helpers (metadata + schema) ----------
   Canonical host is www.comfortify.in because that is the host the
   live site actually serves on. All metadata/schema URLs use it so
   canonicals, OG tags, sitemap and structured data agree. */
export const SITE_URL = "https://www.comfortify.in";
export const LOGO_PATH = "/logo2/craftify-white-logo.png"; // same logo as the footer
export const PHONE_LABEL = "+91 63985 55038";
export const SERVICE_AREAS = [
  "Gurugram",
  "Delhi",
  "Noida",
  "Greater Noida",
  "Ghaziabad",
  "Delhi NCR",
];

/* Build complete per-page metadata: title, description, keywords,
   canonical, Open Graph and Twitter card. Title goes through the
   root layout template ("%s | Comfortify") unless absoluteTitle. */
export function buildMetadata({ title, description, path, keywords, absoluteTitle }) {
  const url = `${SITE_URL}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Comfortify",
      title: absoluteTitle ? title : `${title} | Comfortify`,
      description,
      images: [{ url: LOGO_PATH, width: 2172, height: 724, alt: "Comfortify logo" }],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | Comfortify`,
      description,
      images: [LOGO_PATH],
    },
  };
}

/* Per-service SEO copy, keyed by slug. Primary keyword is
   service + Delhi NCR, with Gurugram/Gurgaon and city variants in
   the description and keywords. No prices or claims beyond what
   the site already states. */
export const SERVICE_SEO = {
  "sofa-repair": {
    name: "Sofa Repair",
    title: "Sofa Repair in Delhi NCR — Fabric Change, Foam & Upholstery",
    description:
      "Sofa repair at home across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — fabric change, foam replacement, springs and frame repair. Free inspection, call +91 63985 55038.",
    keywords: [
      "sofa repair in delhi ncr",
      "sofa repair gurgaon",
      "sofa repair gurugram",
      "sofa repair delhi",
      "sofa repair noida",
      "sofa fabric change",
      "sofa foam replacement",
      "sofa upholstery near me",
    ],
  },
  "new-sofa": {
    name: "Custom Sofa",
    title: "Custom Sofa Manufacturer in Delhi NCR — Made to Order Sofas",
    description:
      "Custom sofas made to order in Gurugram for homes across Delhi, Noida, Greater Noida and Ghaziabad — your size, fabric and firmness, built from scratch. Call +91 63985 55038.",
    keywords: [
      "custom sofa manufacturer delhi ncr",
      "custom sofa gurgaon",
      "made to order sofa",
      "bespoke sofa delhi",
      "sofa manufacturer gurugram",
    ],
  },
  "bed-repair": {
    name: "Bed Repair",
    title: "Bed Repair in Delhi NCR — Headboard, Foam & Fabric Repair",
    description:
      "Bed repair and headboard restoration across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — foam, fabric, frame and storage fixes at home. Call +91 63985 55038.",
    keywords: [
      "bed repair delhi ncr",
      "bed repair gurgaon",
      "headboard repair",
      "bed upholstery repair",
      "bed foam replacement",
    ],
  },
  "new-bed": {
    name: "Custom Bed",
    title: "Custom Bed Manufacturer in Delhi NCR — Upholstered Beds",
    description:
      "Custom upholstered beds with padded headboards, made to order in Gurugram and delivered across Delhi, Noida, Greater Noida and Ghaziabad. Call +91 63985 55038.",
    keywords: [
      "custom bed manufacturer delhi ncr",
      "upholstered bed gurgaon",
      "designer bed with headboard",
      "made to order bed",
    ],
  },
  "recliner-repair": {
    name: "Recliner Repair",
    title: "Recliner Repair in Delhi NCR — Mechanism, Motor & Upholstery",
    description:
      "Manual and motorised recliner repair at home across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — mechanism, motor, foam and leatherette. Call +91 63985 55038.",
    keywords: [
      "recliner repair delhi ncr",
      "recliner repair gurgaon",
      "motorised recliner repair",
      "recliner mechanism repair",
      "recliner sofa repair near me",
    ],
  },
  "new-recliner": {
    name: "Custom Recliner",
    title: "Custom Recliner Manufacturer in Delhi NCR — Made to Order",
    description:
      "Manual and electric recliners made to order in Gurugram for Delhi, Noida, Greater Noida and Ghaziabad homes — your size, fabric and mechanism. Call +91 63985 55038.",
    keywords: [
      "custom recliner manufacturer delhi ncr",
      "made to order recliner",
      "recliner chair manufacturer gurgaon",
      "electric recliner delhi",
    ],
  },
  "highback-chair-repair": {
    name: "High-Back Chair Repair",
    title: "High Back Chair Repair in Delhi NCR — Foam & Upholstery",
    description:
      "High-back and wingback chair repair across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — foam refill, joint repair and fresh upholstery. Call +91 63985 55038.",
    keywords: [
      "high back chair repair delhi ncr",
      "wingback chair repair",
      "highback chair upholstery",
      "chair repair gurgaon",
    ],
  },
  "new-highback-chair": {
    name: "Custom High-Back Chair",
    title: "High Back Chair Manufacturer in Delhi NCR — Custom Chairs",
    description:
      "Custom high-back and wingback chairs made to order in Gurugram, delivered across Delhi, Noida, Greater Noida and Ghaziabad. Call +91 63985 55038.",
    keywords: [
      "high back chair manufacturer delhi ncr",
      "custom wingback chair",
      "highback chair gurgaon",
    ],
  },
  "dining-chair-repair": {
    name: "Dining Chair Repair",
    title: "Dining Chair Repair in Delhi NCR — Seat Foam & Fabric",
    description:
      "Dining chair repair at home across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — seat foam, fabric, leatherette and joint repair. Call +91 63985 55038.",
    keywords: [
      "dining chair repair delhi ncr",
      "dining chair upholstery",
      "chair seat foam replacement",
      "dining chair repair gurgaon",
    ],
  },
  "new-dining-chair": {
    name: "Custom Dining Chair",
    title: "Custom Dining Chair Manufacturer in Delhi NCR",
    description:
      "Custom dining chairs made to order in Gurugram for homes across Delhi, Noida, Greater Noida and Ghaziabad — solid timber, cushioned seats, your finish. Call +91 63985 55038.",
    keywords: [
      "custom dining chair manufacturer delhi ncr",
      "made to order dining chairs",
      "dining chair manufacturer gurgaon",
    ],
  },
  "sofa-cum-bed-repair": {
    name: "Sofa Cum Bed Repair",
    title: "Sofa Cum Bed Repair in Delhi NCR — Hinge & Mechanism Fix",
    description:
      "Sofa-cum-bed repair across Gurugram (Gurgaon), Delhi, Noida, Greater Noida and Ghaziabad — folding hinge, channel, mattress and upholstery fixes at home. Call +91 63985 55038.",
    keywords: [
      "sofa cum bed repair delhi ncr",
      "sofa bed repair gurgaon",
      "sofa cum bed mechanism repair",
    ],
  },
};

/* Service + Breadcrumb structured data for a service page.
   Source-only JSON-LD; nothing here renders in the UI. */
export function serviceSchema(slug) {
  const seo = SERVICE_SEO[slug];
  if (!seo) return [];
  const url = `${SITE_URL}/${slug}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: seo.name,
    serviceType: seo.name,
    description: seo.description,
    url,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: seo.name, item: url },
    ],
  };
  return [service, breadcrumb];
}
