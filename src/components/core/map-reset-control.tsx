import { FullscreenIcon } from "lucide-react";
import { useMap } from "react-leaflet";

import { Button } from "@/components/ui/button";

interface IMapResetControlProps {
  initialPos: [number, number];
  initialZoom: number;
}

export function MapResetControl({ initialPos, initialZoom }: IMapResetControlProps) {
  const map = useMap();

  return (
    <Button
      isIcon
      className="absolute top-[87.6px]! right-4! z-1000 size-8.5 rounded-full border border-gray-300 bg-gray-100"
      onClick={(event) => {
        event.stopPropagation();
        event.preventDefault();
        map.setView(initialPos, initialZoom);
      }}
      title="Haritayı başlangıç konumuna döndür">
      <FullscreenIcon className="size-4 shrink-0" />
      <span className="sr-only">Haritayı başlangıç konumuna döndür</span>
    </Button>
  );
}
