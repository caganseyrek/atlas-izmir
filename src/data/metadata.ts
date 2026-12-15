import type { Metadata } from "next";

export const metadata = {
  personal: {
    name: "Çağan Seyrek",
    website: "https://caganseyrek.com",
  },
  atlas: {
    url: "https://atlas.caganseyrek.com/",
    description: "İzmir'deki önemli, tarihi ve kültürel yerleri gösteren interaktif harita",
  },
} as const;

export const headTags: Metadata = {
  icons: "/favicon.ico",
  authors: {
    name: metadata.personal.name,
    url: metadata.personal.website,
  },
  description: metadata.atlas.description,
  keywords: ["izmir"],
  robots: {
    index: true,
    follow: true,
  },
} as const;
