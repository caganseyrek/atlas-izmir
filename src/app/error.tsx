"use client";

import { CloudAlertIcon } from "lucide-react";
import type { Metadata } from "next";

import { SystemPage } from "@/components/system-page";

export const metadata: Metadata = {
  title: "Hata...",
};

export default function ErrorPage() {
  return (
    <SystemPage
      type="error"
      icon={<CloudAlertIcon />}
      content={{
        title: "Bir Hata Oluştu",
        description: "Bir hata ile karşılaştık. Bunun için çok üzgünüz.",
      }}
    />
  );
}
