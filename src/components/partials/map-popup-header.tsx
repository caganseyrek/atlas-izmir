import { MapPinIcon } from "lucide-react";

import { FlexBox } from "@/components/ui/flexbox";

import type { ILocation } from "@/types";

interface IMapPopupHeaderProps {
  location: ILocation;
}

export function MapPopupHeader({ location }: IMapPopupHeaderProps) {
  return (
    <FlexBox direction="column" className="items-start gap-0.5 pr-6 text-wrap">
      <h3 className="text-foreground text-base font-bold">{location.isim}</h3>

      {location.adres && (
        <FlexBox>
          <MapPinIcon className="size-4 shrink-0" />{" "}
          {location.adres.ilce +
            (location.adres.mahalle && location.adres.mahalle !== location.adres.ilce
              ? ", " + location.adres.mahalle + " Mahallesi"
              : "")}
        </FlexBox>
      )}
    </FlexBox>
  );
}
