import type { ReactNode } from "react";

import type { TileLayerOptions } from "leaflet";
import type { LucideIcon } from "lucide-react";

export type TIcon = LucideIcon;

export interface IWrapper {
  className?: string;
  children?: ReactNode;
}

export interface ICategory {
  title: string;
  locations: ILocation[];
  colors: {
    marker: string;
    select: string;
  };
}

export interface ILocation {
  isim: string;
  aciklama: string | null;
  koordinatlar: {
    enlem: number;
    boylam: number;
  };
  adres: {
    ilce: string;
    mahalle: string | null;
  };
}

export interface ITileLayer {
  url: string;
  options?: TileLayerOptions;
}
