import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://budiyusuf.dev/",
      lastModified: "2026-08-23",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

