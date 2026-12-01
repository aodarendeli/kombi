import { getIlceler } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – hizmet bölgeleri`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export default async function OpengraphImage() {
  const ilceSayisi = (await getIlceler()).length;
  return ogKartiOlustur({
    baslik: `Avrupa Yakası'nın ${ilceSayisi} İlçesinde Servis`,
    altBaslik: "Kombi · Petek Temizliği · Klima · Gaz Dolumu · Montaj",
  });
}
