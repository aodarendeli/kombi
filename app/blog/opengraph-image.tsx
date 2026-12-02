import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – Blog ve Haberler`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return ogKartiOlustur({
    baslik: "Blog ve Haberler",
    altBaslik: "Bakım, tasarruf ve güvenlik rehberleri",
    gorselYolu: "/images/akilli-termostat.jpg",
  });
}
