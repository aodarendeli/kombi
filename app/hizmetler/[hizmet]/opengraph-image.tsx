import { getHizmet, getHizmetler } from "@/lib/data/hizmetler";
import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – hizmet görseli`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export async function generateStaticParams() {
  const hizmetler = await getHizmetler();
  return hizmetler.map((h) => ({ hizmet: h.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ hizmet: string }> }) {
  const { hizmet } = await params;
  const h = await getHizmet(hizmet);
  if (!h) return ogKartiOlustur({ baslik: "İstanbul Kombi ve Klima Servisi" });

  return ogKartiOlustur({
    baslik: `İstanbul ${h.ad}`,
    altBaslik: h.kisaOzet,
    gorselYolu: h.gorsel.src,
  });
}
