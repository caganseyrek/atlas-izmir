"use client";

import { LoaderIcon } from "lucide-react";
import { default as dynamic } from "next/dynamic";

import { FlexBox } from "@/components/ui/flexbox";

const MapComponent = dynamic(() => import("@/components/core/map").then((module) => module.Map), {
  ssr: false,
  loading: () => (
    <FlexBox className="h-dvh w-dvw justify-center">
      <LoaderIcon className="animate-spin" />
    </FlexBox>
  ),
});

export default function RootPage() {
  return <MapComponent />;
}
