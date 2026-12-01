import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – İstanbul Kombi ve Klima Teknik Servisi`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogKartiOlustur({ baslik: "İstanbul Kombi ve Klima Servisi" });
}
