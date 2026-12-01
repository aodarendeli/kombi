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
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { getHizmetler, getHizmet } from "@/lib/data/hizmetler";
import { getHizmetYazilari } from "@/lib/data/blog";
import { getKonumlar, getIlceler } from "@/lib/data/konumlar";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { SITE_URL } from "@/lib/seo/config";
import { sigdir, TITLE_MAX, DESCRIPTION_MAX } from "@/lib/seo/metin";
import { isletme } from "@/lib/data/isletme";

type Props = { params: Promise<{ hizmet: string }> };

export async function generateStaticParams() {
  const hizmetler = await getHizmetler();
  return hizmetler.map((h) => ({ hizmet: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet } = await params;
  const [h, ilceler] = await Promise.all([getHizmet(hizmet), getIlceler()]);
  if (!h) return {};

  // Genel hizmet sayfası hizmetin kapsamını hedefler; "İstanbul {hizmet}"
  // başlığı /{hizmet}/istanbul sayfasında — ikisi aynı sorguda yarışmasın.
  const title = sigdir(
    [
      `${h.ad}: ${h.kisaOzet} | ${isletme.ad}`,
      `${h.ad} – ${h.kisaOzet}`,
      `${h.ad} | ${isletme.ad}`,
    ],
    TITLE_MAX,
  );
  const ozet = h.kisaOzet.toLocaleLowerCase("tr");
  const description = sigdir(
    [
      `İstanbul ${h.tekil}: ${ozet}. Avrupa Yakası'nın ${ilceler.length} ilçesinde aynı gün yerinde servis, ücretsiz arıza tespiti ve garantili işçilik.`,
      `İstanbul ${h.tekil}: ${ozet}. ${ilceler.length} ilçede aynı gün yerinde servis, ücretsiz arıza tespiti ve garantili işçilik.`,
    ],
    DESCRIPTION_MAX,
  );

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/hizmetler/${hizmet}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/hizmetler/${hizmet}`,
    },
  };
}

export default async function HizmetDetayPage({ params }: Props) {
  const { hizmet } = await params;
  const [h, hizmetler, konumlar, ilceler, yazilar] = await Promise.all([
    getHizmet(hizmet),
    getHizmetler(),
    getKonumlar(),
    getIlceler(),
    getHizmetYazilari(hizmet),
  ]);
  if (!h) notFound();

  const ust = h.ustHizmet ? hizmetler.find((x) => x.slug === h.ustHizmet) : undefined;
  const kapsam = hizmetler.filter((x) => x.ustHizmet === h.slug);

  const oncelikliKonumlar = konumlar.filter((k) => k.tip !== "sehir" && k.oncelik);
  const digerIlceler = ilceler.filter((k) => !k.oncelik);

  const breadcrumbItems = [
    { name: "Anasayfa", path: "/" },
    { name: "Hizmetler", path: "/hizmetler" },
    ...(ust ? [{ name: ust.ad, path: `/hizmetler/${ust.slug}` }] : []),
    { name: h.ad, path: `/hizmetler/${h.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[serviceSchema(h), breadcrumbSchema(breadcrumbItems), faqSchema(h.sss)]}
      />

      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={hizmetIkonu(h)}
        gorsel={h.gorsel}
        title={h.ad}
        description={h.ozet}
      >
        <PhoneLink />
      </PageHero>

      <Container className="grid grid-cols-1 gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {h.aciklama.map((p, i) => (
            <p key={i} className="leading-relaxed text-slate-700">
              {p}
            </p>
          ))}

          {ust && (
            <p className="text-sm text-slate-600">
              {h.ad},{" "}
              <Link href={`/hizmetler/${ust.slug}`} className="font-semibold text-brand-600 hover:underline">
                {ust.tekil}
              </Link>{" "}
              hizmetimizin bir parçasıdır; aynı ekip bakım ve arıza onarımını da üstlenir.
            </p>
          )}

          {kapsam.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {h.ad} Kapsamındaki Hizmetler
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {kapsam.map((alt) => {
                  const AltIcon = hizmetIkonu(alt);
                  return (
                    <li key={alt.slug}>
                      <Link
                        href={`/hizmetler/${alt.slug}`}
                        className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200 p-4 transition-colors hover:border-brand-300 hover:bg-brand-50/50"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          <AltIcon className="size-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-semibold text-slate-900 group-hover:text-brand-700">
                            {alt.ad}
                          </span>
                          <span className="mt-0.5 block text-sm leading-snug text-slate-600">
                            {alt.kisaOzet}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {h.belirtiBasligi ?? "Sık Karşılaşılan Arızalar"}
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

          <div className="mt-8">
            <h2 className="font-display text-lg font-bold text-slate-900">Nasıl Çalışıyoruz?</h2>
            <ol className="mt-4 space-y-4">
              {h.surec.map((s, i) => (
                <li key={s.baslik} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{s.baslik}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.aciklama}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 p-6">
          <h2 className="font-display text-base font-bold text-slate-900">
            {h.ad} Verilen Bölgeler
          </h2>
          <ul className="mt-4 space-y-2">
            {oncelikliKonumlar.map((k) => (
              <li key={k.slug}>
                <Link
                  href={`/${h.slug}/${k.slug}`}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                >
                  <MapPin className="size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {k.ad} {h.ad}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="text-sm font-semibold text-slate-900">Diğer İlçelerde {h.ad}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {digerIlceler.map((k) => (
                <li key={k.slug}>
                  <Link
                    href={`/${h.slug}/${k.slug}`}
                    title={`${k.ad} ${h.ad}`}
                    className="inline-flex rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {k.ad}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/hizmet-bolgeleri"
              className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline"
            >
              Tüm hizmet bölgeleri →
            </Link>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="text-sm font-semibold text-slate-900">İlgili Hizmetler</p>
            <ul className="mt-2 space-y-1">
              {hizmetler
                .filter((other) => other.slug !== h.slug && other.kategori === h.kategori)
                .map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/hizmetler/${other.slug}`}
                      className="text-sm text-brand-600 hover:underline"
                    >
                      {other.ad}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/hizmetler" className="text-sm text-slate-500 hover:underline">
                  Tüm hizmetler →
                </Link>
              </li>
            </ul>
          </div>

          {yazilar.length > 0 && (
            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-sm font-semibold text-slate-900">Faydalı Yazılar</p>
              <ul className="mt-2 space-y-2">
                {yazilar.map((y) => (
                  <li key={y.slug}>
                    <Link
                      href={`/blog/${y.slug}`}
                      className="block text-sm leading-snug text-brand-600 hover:underline"
                    >
                      {y.baslik}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>

      <FaqSection items={h.sss} />
      <CtaBanner />
    </>
  );
}
