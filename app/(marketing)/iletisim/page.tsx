import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { AppointmentForm } from "@/components/sections/AppointmentForm";
import { LocationMap } from "@/components/sections/LocationMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { isletme } from "@/lib/data/isletme";
import { getKonumlar } from "@/lib/data/konumlar";
import { getHizmetler } from "@/lib/data/hizmetler";

export const metadata: Metadata = {
  title: "İletişim – Bahçelievler Servis Merkezi",
  description: `${isletme.ad} iletişim: ${isletme.telefonGorunen}, ${isletme.adres.ilce}/${isletme.adres.il} adresi, çalışma saatleri ve yol tarifi. Kombi ve klima servis talebiniz için hemen arayın.`,
  alternates: { canonical: "/iletisim" },
};

const breadcrumbItems = [
  { name: "Anasayfa", path: "/" },
  { name: "İletişim", path: "/iletisim" },
];

export default async function IletisimPage() {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);
  const oncelikliKonumlar = konumlar.filter((k) => k.tip !== "sehir" && k.oncelik);

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />

      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Phone}
        title="İletişim"
        description="Kombi veya klima arızanız için hemen arayın ya da formu doldurun; size en yakın bölgedeki teknisyeni yönlendirelim."
      />

      <Container className="grid grid-cols-1 gap-8 pt-14 pb-16 sm:pt-20 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/3 sm:p-8 lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Randevu Talebi Oluşturun
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Formu gönderdiğinizde talebiniz WhatsApp üzerinden ekibimize
            iletilir.
          </p>
          <div className="mt-6">
            <AppointmentForm hizmetler={hizmetler} konumlar={konumlar} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-base font-bold text-slate-900">İletişim Bilgileri</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Telefon</p>
                  <a
                    href={`tel:${isletme.telefonHref}`}
                    className="text-sm text-slate-600 hover:text-brand-700"
                  >
                    {isletme.telefonGorunen}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">E-posta</p>
                  <a
                    href={`mailto:${isletme.eposta}`}
                    className="text-sm text-slate-600 hover:text-brand-700"
                  >
                    {isletme.eposta}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Adres</p>
                  <p className="text-sm text-slate-600">
                    {isletme.adres.acikAdres}, {isletme.adres.postaKodu} {isletme.adres.ilce}/
                    {isletme.adres.il}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Çalışma Saatleri</p>
                  <p className="text-sm text-slate-600">{isletme.calismaSaatleri.metin}</p>
                </div>
              </li>
            </ul>

            <a
              href={`tel:${isletme.telefonHref}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-accent-500 py-3 text-sm font-semibold text-white hover:bg-accent-600"
            >
              <Phone className="size-4" aria-hidden="true" />
              Hemen Ara
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-base font-bold text-slate-900">
              Hizmet Bölgelerimiz
            </h2>
            <ul className="mt-4 space-y-2">
              {oncelikliKonumlar.map((k) => (
                <li key={k.slug} className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {k.ad}
                </li>
              ))}
            </ul>
            <Link
              href="/hizmet-bolgeleri"
              className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:underline"
            >
              Tüm hizmet bölgeleri →
            </Link>
          </div>
        </div>
      </Container>

      <LocationMap />
    </>
  );
}
