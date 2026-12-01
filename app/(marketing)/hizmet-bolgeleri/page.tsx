import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Zap, CalendarClock, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { getHizmetler } from "@/lib/data/hizmetler";
import { getIlceler } from "@/lib/data/konumlar";
import { SITE_URL } from "@/lib/seo/config";

export async function generateMetadata(): Promise<Metadata> {
  const ilceSayisi = (await getIlceler()).length;
  const title = `Hizmet Bölgeleri – Avrupa Yakası ${ilceSayisi} İlçe`;
  const description = `Avrupa Yakası'nın ${ilceSayisi} ilçesinde kombi, petek temizliği, klima, gaz dolumu ve klima montajı. İlçenizi seçin, bölgenize özel servis bilgisine ulaşın.`;
  return {
    title,
    description,
    alternates: { canonical: "/hizmet-bolgeleri" },
    openGraph: { title, description, url: `${SITE_URL}/hizmet-bolgeleri` },
  };
}

const breadcrumbItems = [
  { name: "Anasayfa", path: "/" },
  { name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" },
];

export default async function HizmetBolgeleriPage() {
  const [ilceler, hizmetler] = await Promise.all([getIlceler(), getHizmetler()]);
  const anaHizmetler = hizmetler.filter((h) => !h.ustHizmet);
  const altHizmetler = (slug: string) => hizmetler.filter((h) => h.ustHizmet === slug);
  const ayniGunSayisi = ilceler.filter((k) => !k.planliServis).length;

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={MapPin}
        title="Hizmet Bölgelerimiz"
        description={`İstanbul Avrupa Yakası'nın ${ilceler.length} ilçesinin tamamında kombi ve klima servisi veriyoruz. İlçenizi seçerek bölgenize özel servis sayfasına ulaşabilirsiniz.`}
      >
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-medium text-white ring-1 ring-white/15">
            <Zap className="size-4 text-emerald-400" aria-hidden="true" />
            {ayniGunSayisi} ilçede genellikle aynı gün
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-medium text-white ring-1 ring-white/15">
            <CalendarClock className="size-4 text-amber-300" aria-hidden="true" />
            {ilceler.length - ayniGunSayisi} uzak ilçede randevulu
          </span>
        </div>
      </PageHero>

      <Container className="pt-12 pb-16 sm:pt-16">
        {/* Hızlı erişim: ilçe adına tıklayınca karta kayar */}
        <nav aria-label="İlçe hızlı erişim" className="rounded-3xl bg-surface p-5 sm:p-6">
          <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
            İlçenizi seçin
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ilceler.map((k) => (
              <li key={k.slug}>
                <a
                  href={`#${k.slug}`}
                  className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-brand-600 hover:text-white hover:ring-brand-600"
                >
                  {k.ad}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {ilceler.map((k) => {
            return (
              <li
                key={k.slug}
                id={k.slug}
                className="flex scroll-mt-28 flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-xl hover:shadow-brand-950/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    <Link href={`/kombi-servisi/${k.slug}`} className="hover:text-brand-700">
                      {k.ad}
                    </Link>
                  </h2>
                  {k.planliServis ? (
                    <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                      Randevulu
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      Aynı gün
                    </span>
                  )}
                </div>

                {k.mahalleler && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {k.mahalleler.slice(0, 4).join(", ")} ve çevresi
                  </p>
                )}

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {anaHizmetler.map((h) => (
                    <li key={h.slug}>
                      <Link
                        href={`/${h.slug}/${k.slug}`}
                        className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {k.ad} {h.ad}
                        <ArrowUpRight
                          className="size-3.5 text-slate-300 group-hover:text-brand-600"
                          aria-hidden="true"
                        />
                      </Link>
                      {altHizmetler(h.slug).length > 0 && (
                        <ul className="mt-1 flex flex-wrap gap-1.5 px-2">
                          {altHizmetler(h.slug).map((alt) => (
                            <li key={alt.slug}>
                              <Link
                                href={`/${alt.slug}/${k.slug}`}
                                title={`${k.ad} ${alt.ad}`}
                                className="inline-flex rounded-full bg-surface px-2.5 py-1 text-xs text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                              >
                                {alt.ad}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm text-slate-500">
          Genel bilgi için:{" "}
          {hizmetler.map((h, i) => (
            <span key={h.slug}>
              {i > 0 && " · "}
              <Link href={`/${h.slug}/istanbul`} className="font-medium text-brand-600 hover:underline">
                İstanbul {h.ad}
              </Link>
            </span>
          ))}
        </p>
      </Container>

      <CtaBanner
        baslik="İlçenizi listede göremediniz mi?"
        aciklama="Arayın, adresinize en uygun servis gününü ve saatini birlikte belirleyelim."
      />
    </>
  );
}
