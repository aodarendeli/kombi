import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, CalendarClock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { getHizmetler, getHizmet } from "@/lib/data/hizmetler";
import { getKonumlar, getKonum, getKomsuKonumlar } from "@/lib/data/konumlar";
import { bulunmaEki } from "@/lib/turkce";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { SITE_URL } from "@/lib/seo/config";
import { sigdir, TITLE_MAX, DESCRIPTION_MAX } from "@/lib/seo/metin";
import { isletme } from "@/lib/data/isletme";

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

  const vaat = k.planliServis ? "Randevulu Servis" : "Aynı Gün Servis";
  // Şablonda layout'taki "| EFL Teknik Servis" eki de sayılmalı; bu yüzden absolute.
  const title = sigdir(
    [
      `${k.ad} ${h.ad} – ${vaat} | ${isletme.ad}`,
      `${k.ad} ${h.ad} | ${isletme.ad}`,
      `${k.ad} ${h.ad} – ${vaat}`,
      `${k.ad} ${h.ad}`,
    ],
    TITLE_MAX,
  );

  const yer =
    k.tip === "sehir"
      ? "Avrupa Yakası'nın tüm ilçelerinde"
      : k.mahalleler && k.mahalleler.length >= 2
        ? `${k.mahalleler[0]}, ${k.mahalleler[1]} ve çevresinde`
        : `${k.ad} genelinde`;
  const servis = k.planliServis ? "randevulu yerinde servis" : "aynı gün yerinde servis";
  const tel = isletme.telefonGorunen;
  const description = sigdir(
    [
      `${k.ad} ${h.tekil}: ${yer} ${servis}. Ücretsiz arıza tespiti, garantili işçilik. Hemen arayın: ${tel}`,
      `${k.ad} ${h.tekil}: ${yer} ${servis}. Ücretsiz arıza tespiti, garantili işçilik. ☎ ${tel}`,
      `${k.ad} ${h.tekil}: ${servis}, ücretsiz arıza tespiti ve garantili işçilik. Hemen arayın: ${tel}`,
      `${k.ad} ${h.tekil}: ${servis}, ücretsiz arıza tespiti, garantili işçilik. ☎ ${tel}`,
    ],
    DESCRIPTION_MAX,
  );

  return {
    title: { absolute: title },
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
  const [h, k, hizmetler] = await Promise.all([
    getHizmet(hizmet),
    getKonum(konum),
    getHizmetler(),
  ]);
  if (!h || !k) notFound();

  const digerHizmetler = hizmetler.filter(
    (other) => other.slug !== h.slug && other.kategori === h.kategori,
  );
  const komsuKonumlar = await getKomsuKonumlar(k);

  // Uzak (randevulu) ilçelerde hizmetin genel "aynı gün" vaadini içeren metinleri
  // kullanma — konuma özel içerikle çelişir ve yanıltıcı olur.
  const ayniGunIddiasi = (metin: string) => /aynı gün/i.test(metin);
  const uygun = (metin: string) => !k.planliServis || !ayniGunIddiasi(metin);
  const hizmetParagrafi = h.aciklama.find(uygun) ?? h.aciklama[0];
  const sss = [...k.sss, ...h.sss.filter((s) => uygun(s.soru) && uygun(s.cevap)).slice(0, 2)];

  const ust = h.ustHizmet ? hizmetler.find((x) => x.slug === h.ustHizmet) : undefined;
  const breadcrumbItems = [
    { name: "Anasayfa", path: "/" },
    ...(ust ? [{ name: ust.ad, path: `/hizmetler/${ust.slug}` }] : []),
    { name: h.ad, path: `/hizmetler/${h.slug}` },
    { name: `${k.ad} ${h.ad}`, path: `/${h.slug}/${k.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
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
          <p className="leading-relaxed text-slate-700">{hizmetParagrafi}</p>

          {k.planliServis && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-100">
              <CalendarClock className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-slate-700">
                <strong className="font-semibold text-slate-900">Randevulu servis bölgesi:</strong>{" "}
                {k.ad} merkeze uzak olduğu için bu bölgeye planlı rotalarla geliyoruz. Talebinizi
                önceden iletirseniz size en yakın uygun günü ve saati bildiririz.
              </p>
            </div>
          )}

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
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              {bulunmaEki(k.ad)} Diğer Hizmetler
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

          {komsuKonumlar.length > 0 && (
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="font-display text-base font-bold text-slate-900">
                Komşu Bölgelerde {h.ad}
              </h2>
              <ul className="mt-4 space-y-2">
                {komsuKonumlar.map((other) => (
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
              <Link
                href="/hizmet-bolgeleri"
                className="mt-3 inline-block px-3 text-sm font-semibold text-brand-600 hover:underline"
              >
                Tüm hizmet bölgeleri →
              </Link>
            </div>
          )}
        </aside>
      </Container>

      <FaqSection items={sss} baslik={`${k.ad} ${h.ad} Hakkında Sık Sorulan Sorular`} />
      <CtaBanner
        baslik={`${bulunmaEki(k.ad)} ${h.tekil} mi lazım?`}
        aciklama="Hemen arayın, bölgenize en yakın teknisyeni yönlendirelim — arıza tespiti ücretsiz."
      />
    </>
  );
}
