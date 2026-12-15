interface ILoaderConfig {
  apiBaseUrl: string;
  dataCategories: {
    apiPathname: string;
    label: string;
    colors: {
      marker: string;
      select: string;
    };
  }[];
}

export const LOADER_CONFIG: ILoaderConfig = {
  apiBaseUrl: "https://openapi.izmir.bel.tr/api/ibb/cbs",
  dataCategories: [
    {
      apiPathname: "/muzeler",
      label: "Müzeler",
      colors: { marker: "#E63946", select: "#B22430" },
    },
    {
      apiPathname: "/tarihiyapilar",
      label: "Tarihi Yapılar",
      colors: { marker: "#FFD43B", select: "#C99700" },
    },
    {
      apiPathname: "/tarihisuyapilari",
      label: "Tarihi Su Yapıları",
      colors: { marker: "#1D3557", select: "#14233A" },
    },
    {
      apiPathname: "/tarihicarsivehanlar",
      label: "Tarihi Çarşı ve Hanlar",
      colors: { marker: "#06D6A0", select: "#049673" },
    },
    {
      apiPathname: "/koskvekonaklar",
      label: "Köşk ve Konaklar",
      colors: { marker: "#2A9D8F", select: "#1F6F65" },
    },
    {
      apiPathname: "/antikkentler",
      label: "Antik Kentler",
      colors: { marker: "#7209B7", select: "#4F0781" },
    },
    {
      apiPathname: "/antikkentyapilari",
      label: "Antik Kent Yapıları",
      colors: { marker: "#4361EE", select: "#2F45A3" },
    },
    {
      apiPathname: "/kuleanitveheykeller",
      label: "Kule, Anıt ve Heykeller",
      colors: { marker: "#E76F51", select: "#B4492B" },
    },
  ],
};
