import type { MetadataRoute } from "next";

import { metadata } from "@/data/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: metadata.atlas.url,
    name: "Atlas",
    short_name: "Atlas",
    description: metadata.atlas.description,
    lang: "tr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
