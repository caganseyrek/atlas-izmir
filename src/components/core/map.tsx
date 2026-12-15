"use client";

import { useState } from "react";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer } from "react-leaflet";

import { MapMarker } from "@/components/core/map-marker";
import { MapMenu } from "@/components/core/map-menu";
import { MapResetControl } from "@/components/core/map-reset-control";
import { MapZoomControls } from "@/components/core/map-zoom-controls";

import { categories } from "@/data/generated";

import type { ICategory } from "@/types";

import { STARTING_POS, STARTING_ZOOM } from "@/constants/map-defaults";

export function Map() {
  const [selected, setSelected] = useState<ICategory>(categories[0]);

  return (
    <MapContainer
      center={STARTING_POS}
      zoom={STARTING_ZOOM}
      zoomControl={false}
      minZoom={2}
      maxBoundsViscosity={0}
      placeholder={
        <div>
          İzmir&apos;deki önemli, tarihî ve kültürel yerleri gösteren interaktif harita.
          <noscript>Bu haritayı görebilmek için JavaScript&apos;i etkinleştirmelisiniz.</noscript>
        </div>
      }
      className="h-dvh w-full">
      <TileLayer
        attribution="&copy; <a href='http://osm.org'>OpenStreetMap</a> contributors. Veriler <a href='https://acikveri.bizizmir.com/tr'>Bizİzmir Açık Veri Portalı</a> üzerinden sağlanmaktadır ve <a href='https://acikveri.bizizmir.com/tr/license'>CC BY 4.0</a> lisansı altındadır."
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapMenu all={categories} selected={selected} setSelected={setSelected} />

      {selected.locations.map((location) => (
        <MapMarker
          key={location.isim + "-" + location.adres.ilce + "-" + String(location.adres.mahalle)}
          location={location}
          title={selected.title}
          color={selected.colors.marker}
        />
      ))}

      <MapZoomControls />
      <MapResetControl initialPos={STARTING_POS} initialZoom={STARTING_ZOOM} />
    </MapContainer>
  );
}
