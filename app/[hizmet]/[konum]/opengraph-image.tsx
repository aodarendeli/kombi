import { getHizmet, getHizmetler } from "@/lib/data/hizmetler";
import { getKonum, getKonumlar } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – bölgesel servis görseli`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export async function generateStaticParams() {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);
  return hizmetler.flatMap((h) => konumlar.map((k) => ({ hizmet: h.slug, konum: k.slug })));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ hizmet: string; konum: string }>;
}) {
  const { hizmet, konum } = await params;
  const [h, k] = await Promise.all([getHizmet(hizmet), getKonum(konum)]);
  if (!h || !k) return ogKartiOlustur({ baslik: "İstanbul Kombi ve Klima Servisi" });

  return ogKartiOlustur({
    baslik: `${k.ad} ${h.ad}`,
    altBaslik: k.planliServis
      ? "Randevulu servis · Ücretsiz arıza tespiti · Garantili işçilik"
      : "Aynı gün servis · Ücretsiz arıza tespiti · Garantili işçilik",
    gorselYolu: h.gorsel.src,
  });
}
