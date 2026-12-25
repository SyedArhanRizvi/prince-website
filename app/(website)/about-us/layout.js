import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Comfortify — Furniture Repair Workshop in Gurugram, Delhi NCR",
  description:
    "Comfortify repairs and builds custom sofas, beds, recliners and high-back chairs near Sikandarpur Metro Station, Gurugram, serving Delhi, Noida, Greater Noida and Ghaziabad.",
  path: "/about-us",
  keywords: [
    "furniture repair workshop gurugram",
    "sofa repair workshop sikandarpur",
    "about comfortify",
    "custom furniture gurgaon",
  ],
});

export default function Layout({ children }) {
  return <>{children}</>;
}
