import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/pricing", 0.9, "monthly"],
    ["/register", 0.8, "yearly"],
    ["/login", 0.4, "yearly"],
    ["/safety", 0.5, "yearly"],
    ["/privacy", 0.2, "yearly"],
    ["/terms", 0.2, "yearly"],
  ];
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${BRAND.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
