import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://hanarcps.com/", changeFrequency: "monthly", priority: 1 },
    ...["icoach/notice", "icoach/terms", "icoach/privacy", "bookquest/terms", "bookquest/privacy"].map((path) => ({ url: `https://hanarcps.com/${path}`, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
