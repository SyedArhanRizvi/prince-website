import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Comfortify — Sofa & Furniture Repair in Gurugram, Delhi NCR",
  description:
    "Contact Comfortify near Sikandarpur Metro Station, Gurugram for sofa, bed, recliner and chair repair or custom furniture across Delhi NCR. Call or WhatsApp +91 63985 55038.",
  path: "/contact-us",
  keywords: [
    "contact comfortify",
    "sofa repair near sikandarpur",
    "furniture repair gurugram contact",
    "sofa repair free inspection delhi ncr",
  ],
});

export default function Layout({ children }) {
  return <>{children}</>;
}
