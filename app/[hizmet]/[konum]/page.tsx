import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  localBusinessSchema,
  serviceSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/seo/schema";
import { getHizmetler, getHizmet } from "@/lib/data/hizmetler";
import { getKonumlar, getKonum, getAltKonumlar } from "@/lib/data/konumlar";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { SITE_URL } from "@/lib/seo/config";

type Props = { params: Promise<{ hizmet: string; konum: string }> };

export async function generateStaticParams() {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);
  return hizmetler.flatMap((h) => konumlar.map((k) => ({ hizmet: h.slug, konum: k.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet, konum } = await params;
  const h = await getHizmet(hizmet);
  const k = await getKonum(konum);
  if (!h || !k) return {};

  const title = `${k.ad} ${h.ad} | Aynı Gün Garantili Servis`;
  const description = `${k.ad} ve çevresinde ${h.tekil}. ${k.giris.slice(0, 110)}… Hemen arayın.`;

  return {
    title,
    description,
    alternates: { canonical: `/${hizmet}/${konum}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${hizmet}/${konum}`,
    },
  };
}

export default async function HizmetKonumPage({ params }: Props) {
  const { hizmet, konum } = await params;
  const [h, k, hizmetler, konumlar] = await Promise.all([
    getHizmet(hizmet),
    getKonum(konum),
    getHizmetler(),
    getKonumlar(),
  ]);
  if (!h || !k) notFound();

  const digerHizmetler = hizmetler.filter(
    (other) => other.slug !== h.slug && other.kategori === h.kategori,
  );
  const komsuKonumlar = konumlar.filter((other) => other.slug !== k.slug && other.tip !== "sehir");
  const altKonumlar = await getAltKonumlar(k.slug);

  const sss = [...k.sss, ...h.sss.slice(0, 2)];

  const breadcrumbItems = [
    { name: "Anasayfa", path: "/" },
    { name: h.ad, path: `/hizmetler/${h.slug}` },
    { name: `${k.ad} ${h.ad}`, path: `/${h.slug}/${k.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(k),
          serviceSchema(h, k),
          breadcrumbSchema(breadcrumbItems),
          faqSchema(sss),
        ]}
      />

      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={hizmetIkonu(h)}
        gorsel={h.gorsel}
        title={`${k.ad} ${h.ad}`}
        description={k.giris}
      >
        <PhoneLink />
      </PageHero>

      <Container className="grid grid-cols-1 gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <p className="leading-relaxed text-slate-700">{k.detay}</p>
          <p className="leading-relaxed text-slate-700">{h.aciklama[0]}</p>

          <div className="mt-8 rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {k.ad} Bölgesinde {h.belirtiBasligi ?? "Sık Karşılaşılan Arızalar"}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {h.yayginArizalar.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {k.mahalleler && k.mahalleler.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Hizmet Verdiğimiz Mahalleler
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {k.mahalleler.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {altKonumlar.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {k.ad} İçindeki Bölgeler
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {altKonumlar.map((alt) => (
                  <Link
                    key={alt.slug}
                    href={`/${h.slug}/${alt.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
                  >
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {alt.ad} {h.ad}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              {k.ad}&apos;da Diğer Hizmetler
            </h2>
            <ul className="mt-4 space-y-2">
              {digerHizmetler.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/${other.slug}/${k.slug}`}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {k.ad} {other.ad}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/hizmetler/${h.slug}`}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand-600 hover:underline"
                >
                  {h.ad} genel bilgi
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              Komşu Bölgelerde {h.ad}
            </h2>
            <ul className="mt-4 space-y-2">
              {komsuKonumlar.slice(0, 6).map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/${h.slug}/${other.slug}`}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <MapPin className="size-4 shrink-0 text-brand-500" aria-hidden="true" />
                    {other.ad}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>

      <FaqSection items={sss} baslik={`${k.ad} ${h.ad} Hakkında Sık Sorulan Sorular`} />
      <CtaBanner
        baslik={`${k.ad}'da ${h.tekil} mi lazım?`}
        aciklama="Hemen arayın, bölgenize en yakın teknisyeni yönlendirelim — arıza tespiti ücretsiz."
      />
    </>
  );
}
