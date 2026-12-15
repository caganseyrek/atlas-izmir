import { ITileLayer } from "@/types";

export const DEFAULT_TILE_LAYER: ITileLayer = {
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  options: {
    attribution:
      "&copy; <a href='http://osm.org' target='_blank' rel='noopener noreferrer nofollow'>OpenStreetMap</a> contributors. Veriler <a href='https://acikveri.bizizmir.com/tr' target='_blank' rel='noopener noreferrer nofollow'>Bizİzmir Açık Veri Portalı</a> üzerinden sağlanmaktadır ve <a href='https://acikveri.bizizmir.com/tr/license' target='_blank' rel='noopener noreferrer nofollow'>CC BY 4.0</a> lisansı altındadır.",
  },
};
