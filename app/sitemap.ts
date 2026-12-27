import type { MetadataRoute } from "next";
import { servicePageData } from "@/public/data/services";
import blogs from "@/public/blogs/blogs";
import { SITE_URL } from "@/lib/seo";

/* Generated from the real route list on every build, so new
   service pages appear without hand editing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about-us", "/work", "/contact-us", "/privacy", "/blogs"];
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
    ...blogs
      .filter((blog) => blog.status === "published")
      .map((blog) => ({
        url: `${SITE_URL}/${blog.slug}`,
        lastModified: blog.updatedAt ?? blog.publishedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
