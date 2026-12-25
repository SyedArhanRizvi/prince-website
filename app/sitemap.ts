import type { MetadataRoute } from "next";
import { servicePageData } from "@/public/data/services";
import { SITE_URL } from "@/lib/seo";

/* Generated from the real route list on every build, so new
   service pages appear without hand editing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about-us", "/work", "/contact-us", "/privacy"];
  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...servicePageData.map((service) => ({
      url: `${SITE_URL}/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
