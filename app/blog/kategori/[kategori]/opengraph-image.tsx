import { getBlogKategorileri, getBlogKategorisi } from "@/lib/data/blog";
import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – blog kategorisi`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export async function generateStaticParams() {
  const kategoriler = await getBlogKategorileri();
  return kategoriler.map((k) => ({ kategori: k.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;
  const k = await getBlogKategorisi(kategori);
  return ogKartiOlustur({
    baslik: k ? `${k.ad} Yazıları` : "Kombi ve Klima Blogu",
    altBaslik: "Blog · Kombi ve klima rehberi",
    gorselYolu: "/images/akilli-termostat.jpg",
  });
}
