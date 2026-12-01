import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BlogKart } from "@/components/blog/BlogKart";
import type { BlogKategori, BlogYazi } from "@/lib/data/blog";
import { cn } from "@/lib/utils";

/** /blog ve /blog/kategori/[kategori] sayfalarının ortak gövdesi: kategori sekmeleri + kart ızgarası. */
export function BlogListe({
  yazilar,
  kategoriler,
  aktifKategori,
}: {
  yazilar: BlogYazi[];
  kategoriler: BlogKategori[];
  aktifKategori?: string;
}) {
  const kategoriMap = new Map(kategoriler.map((k) => [k.slug, k]));
  const sekmeSinifi = (aktif: boolean) =>
    cn(
      "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors",
      aktif
        ? "bg-brand-600 text-white shadow-md shadow-brand-600/25"
        : "bg-white text-slate-700 ring-1 ring-slate-200 hover:text-brand-700 hover:ring-brand-300",
    );

  return (
    <Container className="pt-12 pb-20 sm:pt-16">
      <nav aria-label="Blog kategorileri">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/blog"
              aria-current={!aktifKategori ? "page" : undefined}
              className={sekmeSinifi(!aktifKategori)}
            >
              Tüm Yazılar
            </Link>
          </li>
          {kategoriler.map((k) => (
            <li key={k.slug}>
              <Link
                href={`/blog/kategori/${k.slug}`}
                aria-current={aktifKategori === k.slug ? "page" : undefined}
                className={sekmeSinifi(aktifKategori === k.slug)}
              >
                {k.ad}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {yazilar.map((y, i) => (
          <li key={y.slug}>
            <BlogKart yazi={y} kategori={kategoriMap.get(y.kategori)} oncelikli={i < 3} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
