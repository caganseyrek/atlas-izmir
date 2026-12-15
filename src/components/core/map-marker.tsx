"use client";

import L from "leaflet";
import { Marker, Popup, Tooltip, useMap } from "react-leaflet";

import { FlexBox } from "@/components/ui/flexbox";
import { Separator } from "@/components/ui/separator";

import { MapPopupHeader } from "@/components/partials/map-popup-header";
import { getMarkerIcon } from "@/components/partials/marker-icon";

import type { ILocation } from "@/types";

interface IMapMarker {
  title: string;
  location: ILocation;
  color: string;
}

export function MapMarker({ title, location, color }: IMapMarker) {
  const map = useMap();

  const icon = new L.DivIcon({
    className: "text",
    html: getMarkerIcon(color),
    iconSize: [40, 40],
    iconAnchor: [12, 24],
    popupAnchor: [8, -16],
    tooltipAnchor: [8, 16],
  });

  return (
    <Marker
      position={[location.koordinatlar.enlem, location.koordinatlar.boylam]}
      icon={icon}
      eventHandlers={{
        click: (event) => {
          const location = event.target.getLatLng();
          map.flyToBounds([location], { maxZoom: map.getZoom() > 12 ? map.getZoom() : 12 });
        },
      }}>
      <Tooltip direction="bottom">
        {location.isim} <b>({title})</b>
      </Tooltip>

      <Popup>
        <MapPopupHeader location={location} />

        {location.aciklama && (
          <>
            <Separator />
            <FlexBox className="w-full items-start overflow-y-scroll pr-2 text-wrap">{location.aciklama}</FlexBox>
          </>
        )}
      </Popup>
    </Marker>
  );
}
