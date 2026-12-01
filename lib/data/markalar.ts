// Servis verilen başlıca markalar. Yalnızca metin olarak kullanılır (logo yok) ve
// "servis verdiğimiz markalar" bağlamındadır — "yetkili servis" iddiası taşımaz.
// TODO: Backend/CMS hazır olduğunda gövde fetch/DB sorgusuna dönüşecek.

export type MarkaGrubu = {
  kategori: "kombi" | "klima";
  baslik: string;
  hizmetSlug: string; // grubun bağlandığı ana hizmet sayfası
  markalar: string[]; // öne çıkan markalar — büyük kutucuk
  digerMarkalar: string[]; // sektördeki diğer markalar — küçük etiket
};

const markaGruplari: MarkaGrubu[] = [
  {
    kategori: "kombi",
    baslik: "Kombi Markaları",
    hizmetSlug: "kombi-servisi",
    markalar: [
      "Vaillant",
      "Bosch",
      "Baymak",
      "Demirdöküm",
      "Buderus",
      "Ferroli",
      "ECA",
      "Airfel",
    ],
    digerMarkalar: [
      "Alarko",
      "Arçelik",
      "Ariston",
      "Baxi",
      "Beko",
      "Beretta",
      "Biasi",
      "Chaffoteaux",
      "Daikin",
      "Immergas",
      "Junkers",
      "Protherm",
      "Remeha",
      "Sanica",
      "Saunier Duval",
      "Termodinamik",
      "Vestel",
      "Viessmann",
      "Warmhaus",
      "Wolf",
    ],
  },
  {
    kategori: "klima",
    baslik: "Klima Markaları",
    hizmetSlug: "klima-servisi",
    markalar: [
      "Daikin",
      "Mitsubishi Electric",
      "Samsung",
      "LG",
      "Arçelik",
      "Vestel",
      "Baymak",
      "Airfel",
    ],
    digerMarkalar: [
      "Alarko Carrier",
      "Beko",
      "Bosch",
      "Carrier",
      "Demirdöküm",
      "Electrolux",
      "Fujitsu",
      "Gree",
      "Haier",
      "Hisense",
      "Hitachi",
      "Midea",
      "Mitsubishi Heavy Industries",
      "Panasonic",
      "Profilo",
      "Regal",
      "Sharp",
      "TCL",
      "Toshiba",
      "Vaillant",
    ],
  },
];

export async function getMarkaGruplari(): Promise<MarkaGrubu[]> {
  return markaGruplari;
}
