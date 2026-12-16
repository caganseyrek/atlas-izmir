import { ITileLayer } from "@/types";

export const DEFAULT_TILE_LAYER: ITileLayer = {
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  options: {
    attribution:
      "&copy; <a href='http://osm.org' target='_blank' rel='noopener noreferrer nofollow'>OpenStreetMap</a> contributors.",
  },
};
