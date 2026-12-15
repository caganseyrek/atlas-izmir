import { MinusIcon, PlusIcon } from "lucide-react";
import { useMap } from "react-leaflet";

import { Button } from "@/components/ui/button";

import { FlexBox } from "../ui/flexbox";

export function MapZoomControls() {
  const map = useMap();

  return (
    <FlexBox
      direction="column"
      className="absolute top-4! right-4! z-1000 w-fit gap-0 rounded-full border border-gray-300 bg-gray-100">
      <Button
        isIcon
        className="rounded-t-full"
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
          map.zoomIn();
        }}
        title="Yakınlaştır">
        <PlusIcon className="size-4 shrink-0" />
        <span className="sr-only">Yakınlaştır</span>
      </Button>

      <Button
        isIcon
        className="rounded-t-full"
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
          map.zoomOut();
        }}
        title="Uzaklaştır">
        <MinusIcon className="size-4 shrink-0" />
        <span className="sr-only">Uzaklaştır</span>
      </Button>
    </FlexBox>
  );
}
