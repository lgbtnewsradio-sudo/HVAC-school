import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Signed-in app, admin and API routes have nothing for search engines.
      disallow: ["/api/", "/admin", "/dashboard", "/profile", "/review", "/certificates/"],
    },
    sitemap: `${BRAND.url}/sitemap.xml`,
  };
}
