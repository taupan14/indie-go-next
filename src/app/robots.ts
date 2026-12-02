import type { MetadataRoute } from "next";
import { siteBase } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteBase();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/settings",
          "/thread/new",
          "/u/",
          "/masuk",
          "/api/",
          "/auth/",
          "/*?q=",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
