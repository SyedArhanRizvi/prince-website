import HomePage from "@/features/home/page/HomePage";
import { buildMetadata } from "@/lib/seo";
import React from "react";

export const metadata = buildMetadata({
  absoluteTitle: true,
  title:
    "Comfortify | Sofa, Bed, Recliner & High-Back Chair Specialists in Gurugram & Delhi NCR",
  description:
    "Sofa repair, custom sofas, bed repair, recliner servicing, and high-back chair upholstery in Gurugram with Delhi NCR coverage. Free inspection, Call +91 63985 55038 or WhatsApp.",
  path: "/",
  keywords: [
    "sofa repair gurugram",
    "sofa repair gurgaon",
    "custom sofa delhi ncr",
    "bed repair gurugram",
    "recliner repair gurugram",
    "high back chair repair delhi ncr",
    "furniture repair delhi ncr",
  ],
});

function page() {
  return <HomePage />;
}

export default page;
