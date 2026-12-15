import type { MetadataRoute } from "next";

import { metadata } from "@/data/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: metadata.atlas.url,
      changeFrequency: "yearly",
      priority: 1,
    },
  ];
}
