import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";

/* ---------- Fonts ---------- */
const garamond = Cormorant_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ---------- Site constants ----------
   Not exported on purpose: Next.js only allows specific exports
   (metadata, viewport, default...) from a layout file. */
const SITE_URL = "https://www.comfortify.in"; // canonical host the live site serves on
const LOGO_PATH = "/logo2/craftify-white-logo.png"; // same logo as the footer
const INSTAGRAM_URL = "https://www.instagram.com/visit_comfortify.in/";
const FACEBOOK_URL = "https://www.facebook.com/share/1KmrvdWeNB/";

const HOME_CONTACT = {
  phoneLabel: "+91 63985 55038",
  callHref: "tel:+916398555038",
  whatsappHref:
    "https://wa.me/916398555038?text=Hi%20Comfortify%2C%20I%20need%20help%20with%20a%20sofa%2C%20bed%2C%20recliner%2C%20or%20high-back%20chair%20in%20Gurugram.",
  email: "contact.comfortify@gmail.com",
};

/* ---------- Metadata (applies to every page) ---------- */
export const metadata = {
  // Makes relative URLs (OG images, canonicals) resolve to the live domain
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Comfortify | Sofa, Bed, Recliner & High-Back Chair Specialists in Gurugram & Delhi NCR",
    // Inner pages that set their own title become "Sofa Repair | Comfortify"
    template: "%s | Comfortify",
  },
  description:
    "Sofa repair, custom sofas, bed repair, recliner servicing, and high-back chair upholstery in Gurugram with Delhi NCR coverage. Free inspection, Call +91 63985 55038 or WhatsApp.",
  keywords: [
    "sofa repair gurugram",
    "custom sofa delhi ncr",
    "bed repair gurugram",
    "recliner repair gurugram",
    "high back chair repair delhi ncr",
    "sofa cum bed repair gurugram",
    "upholstery gurugram",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "Comfortify",
    title: "Comfortify | Sofas, Beds, Recliners & High-Back Chairs in Gurugram",
    description:
      "Dedicated to sofas, beds, recliners, and high-back chairs across Gurugram and Delhi NCR. Call +91 63985 55038 or chat on WhatsApp.",
    images: [
      {
        url: LOGO_PATH,
        width: 2172,
        height: 724,
        alt: "Comfortify logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comfortify | Sofas, Beds, Recliners & High-Back Chairs — Gurugram & Delhi NCR",
    description:
      "Repair and custom builds for sofas, beds, recliners, and high-back chairs. Call +91 63985 55038.",
    images: [LOGO_PATH],
  },
  other: {
    "contact:phone_number": "+916398555038",
    "contact:whatsapp": "https://wa.me/916398555038",
    "contact:email": HOME_CONTACT.email,
  },
};

/* ---------- Structured data: business (safe on every page) ---------- */
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Comfortify",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}${LOGO_PATH}`,
  telephone: "+916398555038",
  email: HOME_CONTACT.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Sikandarpur Metro Station",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122004",
    addressCountry: "IN",
  },
  areaServed: ["Gurugram", "Delhi NCR", "New Delhi", "Noida", "Greater Noida", "Ghaziabad"],
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL, "https://wa.me/916398555038"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sofas, Beds, Recliners & High-Back Chairs",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sofa Repair & Custom Sofas",
          url: `${SITE_URL}/sofa-repair`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bed Repair & Custom Beds",
          url: `${SITE_URL}/bed-repair`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Recliner Repair",
          url: `${SITE_URL}/recliner-repair`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "High-Back Chair Repair",
          url: `${SITE_URL}/highback-chair-repair`,
        },
      },
    ],
  },
};

// Escape "<" so the JSON can never close the script tag early
const businessSchemaJson = JSON.stringify(businessSchema).replace(/</g, "\\u003c");

/* ---------- Layout ---------- */
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${garamond.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: businessSchemaJson }}
        />
        <Suspense fallback={<div className="h-20" />}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}