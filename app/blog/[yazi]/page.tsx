import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, ListOrdered, ArrowRight, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { BlogIcerik } from "@/components/blog/BlogIcerik";
import { BlogKart } from "@/components/blog/BlogKart";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import {
  baslikId,
  getBlogKategorileri,
  getBlogYazilari,
  getBlogYazisi,
  getIlgiliYazilar,
  okumaSuresi,
} from "@/lib/data/blog";
import { getHizmetler } from "@/lib/data/hizmetler";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { isletme } from "@/lib/data/isletme";
import { SITE_URL } from "@/lib/seo/config";
import { sigdir, TITLE_MAX } from "@/lib/seo/metin";
import { tarihYaz } from "@/lib/tarih";

type Props = { params: Promise<{ yazi: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const yazilar = await getBlogYazilari();
  return yazilar.map((y) => ({ yazi: y.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { yazi } = await params;
  const y = await getBlogYazisi(yazi);
  if (!y) return {};

  const kisa = y.seoBaslik ?? y.baslik;
  const title = sigdir([`${kisa} | ${isletme.ad}`, kisa], TITLE_MAX);
  const url = `${SITE_URL}/blog/${y.slug}`;

  return {
    title: { absolute: title },
    description: y.ozet,
    alternates: { canonical: `/blog/${y.slug}` },
    openGraph: {
      type: "article",
      title,
      description: y.ozet,
      url,
      publishedTime: y.yayinTarihi,
      modifiedTime: y.guncellemeTarihi ?? y.yayinTarihi,
    },
  };
}

export default async function BlogYaziPage({ params }: Props) {
  const { yazi } = await params;
  const y = await getBlogYazisi(yazi);
  if (!y) notFound();

  const [kategoriler, hizmetler, ilgiliYazilar] = await Promise.all([
    getBlogKategorileri(),
    getHizmetler(),
    getIlgiliYazilar(y),
  ]);
  const kategori = kategoriler.find((k) => k.slug === y.kategori);
  const kategoriMap = new Map(kategoriler.map((k) => [k.slug, k]));
  const ilgiliHizmetler = y.ilgiliHizmetler
    .map((slug) => hizmetler.find((h) => h.slug === slug))
    .filter((h) => h !== undefined);
  const basliklar = y.icerik.filter((b) => b.tip === "h2").map((b) => b.metin);

  const breadcrumbItems = [
    { name: "Anasayfa", path: "/" },
    { name: "Blog", path: "/blog" },
    ...(kategori ? [{ name: kategori.ad, path: `/blog/kategori/${kategori.slug}` }] : []),
    { name: y.baslik, path: `/blog/${y.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema(y, kategori),
          breadcrumbSchema(breadcrumbItems),
          ...(y.sss.length > 0 ? [faqSchema(y.sss)] : []),
        ]}
      />

      <article>
        <header className="bg-surface pt-10 pb-12 sm:pt-14">
          <Container className="max-w-4xl">
            <Breadcrumbs items={breadcrumbItems} />
            {kategori && (
              <Link
                href={`/blog/kategori/${kategori.slug}`}
                className="mt-8 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-100 hover:bg-brand-100"
              >
                {kategori.ad}
              </Link>
            )}
            <h1 className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              {y.baslik}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-slate-600">{y.ozet}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">{isletme.ad} Ekibi</span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />
                <time dateTime={y.yayinTarihi}>{tarihYaz(y.yayinTarihi)}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {okumaSuresi(y)} dk okuma
              </span>
            </div>
          </Container>
          <Container className="mt-10 max-w-5xl">
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-slate-200">
              <Image
                src={y.gorsel.src}
                alt={y.gorsel.alt}
                fill
                priority
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </header>

        <Container className="grid max-w-6xl grid-cols-1 gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div className="min-w-0">
            <BlogIcerik bloklar={y.icerik} />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {basliklar.length > 1 && (
              <nav
                aria-label="İçindekiler"
                className="rounded-2xl border border-slate-200 p-5"
              >
                <p className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                  <ListOrdered className="size-4 text-brand-600" aria-hidden="true" />
                  İçindekiler
                </p>
                <ol className="mt-3 space-y-2 text-sm">
                  {basliklar.map((b) => (
                    <li key={b}>
                      <a
                        href={`#${baslikId(b)}`}
                        className="block leading-snug text-slate-600 hover:text-brand-700"
                      >
                        {b}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {ilgiliHizmetler.length > 0 && (
              <div className="rounded-2xl bg-brand-950 p-5 text-white">
                <p className="flex items-center gap-2 font-display text-base font-bold">
                  <Wrench className="size-4 text-brand-400" aria-hidden="true" />
                  Profesyonel destek mi lazım?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                  Avrupa Yakası&apos;nda yerinde servis, ücretsiz arıza tespiti.
                </p>
                <ul className="mt-4 space-y-1.5">
                  {ilgiliHizmetler.map((h) => {
                    const Icon = hizmetIkonu(h);
                    return (
                      <li key={h.slug}>
                        <Link
                          href={`/hizmetler/${h.slug}`}
                          className="flex items-center gap-2.5 rounded-lg bg-white/5 px-3 py-2 text-sm font-medium text-white/90 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                        >
                          <Icon className="size-4 text-brand-400" aria-hidden="true" />
                          {h.ad}
                          <ArrowRight className="ml-auto size-3.5 text-white/40" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <PhoneLink className="mt-4 w-full justify-center" />
              </div>
            )}
          </aside>
        </Container>
      </article>

      {y.sss.length > 0 && <FaqSection items={y.sss} baslik="Bu Konuda Sık Sorulanlar" />}

      {ilgiliYazilar.length > 0 && (
        <section aria-labelledby="ilgili-yazilar" className="py-16 sm:py-20">
          <Container>
            <div className="flex items-end justify-between gap-4">
              <h2
                id="ilgili-yazilar"
                className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
              >
                İlgili Yazılar
              </h2>
              <Link href="/blog" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                Tüm yazılar →
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ilgiliYazilar.map((iy) => (
                <li key={iy.slug}>
                  <BlogKart yazi={iy} kategori={kategoriMap.get(iy.kategori)} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
