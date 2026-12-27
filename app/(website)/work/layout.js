import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Work — Sofa Repair & Custom Furniture in Delhi NCR",
  description:
    "Real sofa repair, bed restoration, recliner and custom furniture work by Comfortify across Gurugram, Delhi, Noida, Greater Noida and Ghaziabad. Call +91 63985 55038.",
  path: "/work",
  keywords: [
    "sofa repair work delhi ncr",
    "furniture restoration gurugram",
    "custom sofa work gurgaon",
    "before after sofa repair",
  ],
});

export default function Layout({ children }) {
  return <>{children}</>;
}
