import { writeFile } from "node:fs/promises";

import { capitalize } from "@/helpers/capitalize";
import { filter } from "@/helpers/filter";
import { normalize } from "@/helpers/normalize";
import { hasContent, pipe, transformOrNull } from "@/helpers/utils";

import type { ICategory } from "@/types";

import { LOADER_CONFIG } from "@/constants/loader-config";

interface IApiResponse {
  sayfadaki_kayitsayisi: number;
  kayit_sayisi: number;
  sayfa_numarasi: number;
  toplam_sayfa_sayisi: number;
  onemliyer: {
    ILCE: string;
    KAPINO: string | null;
    ENLEM: number;
    BOYLAM: number;
    ACIKLAMA: string | null;
    ILCEID: string;
    MAHALLE: string | null;
    MAHALLEID: string | null;
    ADI: string;
    YOL: string | null;
  }[];
}

export async function refreshData() {
  const categories: ICategory[] = [];

  for (const category of LOADER_CONFIG.dataCategories) {
    const url = `${LOADER_CONFIG.apiBaseUrl}${category.apiPathname}`;

    // oxlint-disable-next-line no-console
    console.log(`Fetching '${category.label}' from ${url}`);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch ${category.apiPathname}: ${response.status}`);
    }

    const data: IApiResponse = await response.json();

    const newCategory: ICategory = {
      title: category.label,
      colors: category.colors,
      locations: data.onemliyer
        .filter((item) => hasContent(item.ACIKLAMA))
        .map((item) => ({
          isim: pipe(item.ADI, normalize, capitalize),
          aciklama: transformOrNull(item.ACIKLAMA, (value) => pipe(value, filter, normalize)),
          koordinatlar: {
            enlem: item.ENLEM,
            boylam: item.BOYLAM,
          },
          adres: {
            ilce: capitalize(item.ILCE),
            mahalle: transformOrNull(item.MAHALLE, capitalize),
          },
        })),
    };

    categories.push(newCategory);
  }

  const fileContent: string = ` // This file is auto generated. Do not edit.
import type { ICategory } from "@/types";

export const categories: ICategory[] = ${JSON.stringify(categories, null, 2)}`;

  await writeFile("./src/data/generated.ts", fileContent, "utf-8");
}

await refreshData();
