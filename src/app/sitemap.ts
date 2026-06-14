import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";

const base = "https://barkside.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/eat",
    "/adventure-gear",
    "/find-us",
    "/contact",
  ];

  const catRoutes = categories.map((c) => `/eat/${c.slug}`);

  return [...staticRoutes, ...catRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
