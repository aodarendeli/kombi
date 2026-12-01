import { getBlogYazilari, getBlogYazisi } from "@/lib/data/blog";
import { isletme } from "@/lib/data/isletme";
import { ogKartiOlustur, OG_BOYUT } from "@/lib/seo/og-kart";

export const alt = `${isletme.ad} – blog yazısı görseli`;
export const size = OG_BOYUT;
export const contentType = "image/png";

export async function generateStaticParams() {
  const yazilar = await getBlogYazilari();
  return yazilar.map((y) => ({ yazi: y.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ yazi: string }> }) {
  const { yazi } = await params;
  const y = await getBlogYazisi(yazi);
  if (!y) return ogKartiOlustur({ baslik: "Kombi ve Klima Blogu" });

  return ogKartiOlustur({
    baslik: y.seoBaslik ?? y.baslik,
    altBaslik: "Blog · Kombi ve klima rehberi",
    gorselYolu: y.gorsel.src,
  });
}
