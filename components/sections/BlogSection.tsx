import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCarousel } from "@/components/ui/ReviewCarousel";
import { BlogKart } from "@/components/blog/BlogKart";
import { getBlogKategorileri, getBlogYazilari } from "@/lib/data/blog";

const GOSTERILECEK = 6;

export async function BlogSection() {
  const [yazilar, kategoriler] = await Promise.all([getBlogYazilari(), getBlogKategorileri()]);
  if (yazilar.length === 0) return null;
  const kategoriMap = new Map(kategoriler.map((k) => [k.slug, k]));

  return (
    <section id="blog" className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            etiket="Blog"
            baslik="Kombi ve Klima Rehberi"
            aciklama="Faturayı düşüren ayarlar, sık görülen arızalar ve ısınma güvenliği üzerine teknisyenlerimizden pratik bilgiler."
          />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-colors hover:bg-brand-700 md:self-auto"
          >
            Tümünü oku
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12">
          <ReviewCarousel
            etiket="Son blog yazıları"
            ipucu="Diğer yazılar için kaydırın"
            oncekiEtiket="Önceki yazılar"
            sonrakiEtiket="Sonraki yazılar"
          >
            {yazilar.slice(0, GOSTERILECEK).map((y) => (
              <li
                key={y.slug}
                className="w-[85%] shrink-0 snap-start sm:w-[60%] md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <BlogKart yazi={y} kategori={kategoriMap.get(y.kategori)} />
              </li>
            ))}
          </ReviewCarousel>
        </div>
      </Container>
    </section>
  );
}
