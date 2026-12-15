import { PackageOpenIcon } from "lucide-react";
import type { Metadata } from "next";

import { SystemPage } from "@/components/system-page";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı...",
};

export default function NotFoundPage() {
  return (
    <SystemPage
      type="not_found"
      icon={<PackageOpenIcon />}
      content={{
        title: "Sayfa Bulunamadı",
        description: "Bu adreste bir sayfa bulamadık.",
      }}
    />
  );
}
