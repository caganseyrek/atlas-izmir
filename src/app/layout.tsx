import { cn } from "cn";
import type { Metadata } from "next";
import { Domine, Inter } from "next/font/google";

import { headTags } from "@/data/metadata";

import type { IWrapper } from "@/types";

import "@/globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s - Atlas",
    default: "Atlas",
  },
  ...headTags,
};

const inter = Inter({ subsets: ["latin"] });
const domine = Domine({ subsets: ["latin"] });

export default function RootLayout({ children }: Pick<IWrapper, "children">) {
  return (
    <html lang="tr">
      <body className={cn(inter.className, domine.className)}>{children}</body>
    </html>
  );
}
