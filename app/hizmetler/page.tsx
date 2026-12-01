import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { getHizmetlerByKategori, type Hizmet } from "@/lib/data/hizmetler";
import { getKonumlar } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "İstanbul genelinde sunduğumuz kombi ve klima teknik servis hizmetleri: bakım, arıza tespiti, gaz dolumu, montaj ve petek temizliği. Aynı gün, garantili servis.",
  alternates: { canonical: "/hizmetler" },
};

const breadcrumbItems = [
  { name: "Anasayfa", path: "/" },
  { name: "Hizmetler", path: "/hizmetler" },
];

const kategoriler = [
  { key: "kombi" as const, baslik: "Kombi Hizmetleri" },
  { key: "klima" as const, baslik: "Klima Hizmetleri" },
];

export default async function HizmetlerPage() {
  const [konumlar, kombiHizmetleri, klimaHizmetleri] = await Promise.all([
    getKonumlar(),
    getHizmetlerByKategori("kombi"),
    getHizmetlerByKategori("klima"),
  ]);
  const oncelikliKonumlar = konumlar.filter((k) => k.tip !== "sehir" && k.oncelik);
  const tumHizmetler = [...kombiHizmetleri, ...klimaHizmetleri];
  const anaOlanlar = (liste: Hizmet[]) => liste.filter((h) => !h.ustHizmet);
  const hizmetlerByKategori = {
    kombi: anaOlanlar(kombiHizmetleri),
    klima: anaOlanlar(klimaHizmetleri),
  };
  const altHizmetler = (slug: string) => tumHizmetler.filter((h) => h.ustHizmet === slug);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Wrench}
        title="Hizmetlerimiz"
        description={`${isletme.ad} olarak İstanbul genelinde kombi ve klima için bakım, arıza tespiti, gaz dolumu, montaj ve petek temizliği hizmeti veriyoruz. Aşağıdan hizmet detaylarına ve bölge bazlı sayfalara ulaşabilirsiniz.`}
      />

      <Container className="space-y-14 pt-14 pb-16 sm:pt-20">
        {kategoriler.map((kat) => (
          <div key={kat.key}>
            <h2 className="font-display text-xl font-bold text-slate-900">{kat.baslik}</h2>
            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {hizmetlerByKategori[kat.key].map((h) => {
                const Icon = hizmetIkonu(h);
                const kapsam = altHizmetler(h.slug);
                return (
                  <div key={h.slug} className="rounded-2xl border border-slate-200 p-6">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                      <Link href={`/hizmetler/${h.slug}`} className="hover:underline">
                        {h.ad}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.ozet}</p>

                    {kapsam.length > 0 && (
                      <>
                        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Kapsamındaki hizmetler
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {kapsam.map((alt) => (
                            <li key={alt.slug}>
                              <Link
                                href={`/hizmetler/${alt.slug}`}
                                className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
                              >
                                {alt.ad}
                                <ArrowRight className="size-3" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Bölgeler
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {oncelikliKonumlar.map((k) => (
                        <li key={k.slug}>
                          <Link
                            href={`/${h.slug}/${k.slug}`}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:border-brand-300 hover:text-brand-700"
                          >
                            <MapPin className="size-3" aria-hidden="true" />
                            {k.ad}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/hizmetler/${h.slug}`}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2"
                    >
                      Detaylı bilgi
                      <ArrowRight className="size-4 transition-all" aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </Container>

      <CtaBanner />
    </>
  );
}
