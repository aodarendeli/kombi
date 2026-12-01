import { isletme } from "@/lib/data/isletme";
import { haritaUrl } from "@/lib/harita";
import type { Hizmet } from "@/lib/data/hizmetler";
import type { Konum } from "@/lib/data/konumlar";
import type { BlogYazi, BlogKategori } from "@/lib/data/blog";
import { SITE_URL } from "@/lib/seo/config";

const LOCALBUSINESS_ID = `${SITE_URL}/#localbusiness`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: isletme.ad,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    telephone: isletme.telefonHref,
    ...(isletme.sosyalMedya.instagram || isletme.sosyalMedya.facebook
      ? {
          sameAs: [
            isletme.sosyalMedya.instagram,
            isletme.sosyalMedya.facebook,
          ].filter(Boolean),
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: isletme.ad,
    url: SITE_URL,
    inLanguage: "tr-TR",
  };
}

/**
 * İşletmenin tek LocalBusiness kaydı — yalnızca kök layout'ta bir kez basılır.
 * Sayfalar işletmeye `Service.provider` üzerinden @id ile bağlanır; ikinci bir
 * kopya (farklı areaServed ile) aynı @id için çelişkili veri üretir.
 */
export function localBusinessSchema(ilceAdlari: string[]) {

  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": LOCALBUSINESS_ID,
    name: isletme.ad,
    image: `${SITE_URL}/logo.png`,
    url: SITE_URL,
    telephone: isletme.telefonHref,
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: isletme.adres.acikAdres,
      addressLocality: isletme.adres.ilce,
      addressRegion: isletme.adres.il,
      postalCode: isletme.adres.postaKodu,
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: isletme.geo.latitude,
      longitude: isletme.geo.longitude,
    },
    hasMap: haritaUrl(),
    parentOrganization: { "@id": ORGANIZATION_ID },
    areaServed: ilceAdlari.map((ad) => ({
      "@type": "AdministrativeArea",
      name: `${ad}, ${isletme.adres.il}`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: isletme.calismaSaatleri.gunler,
        opens: isletme.calismaSaatleri.acilis,
        closes: isletme.calismaSaatleri.kapanis,
      },
    ],
  };
}

export function serviceSchema(hizmet: Hizmet, konum?: Konum) {
  const ilce = konum && konum.tip !== "sehir" ? konum : undefined;
  const url = konum
    ? `${SITE_URL}/${hizmet.slug}/${konum.slug}`
    : `${SITE_URL}/hizmetler/${hizmet.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${ilce ? ilce.ad : isletme.adres.il} ${hizmet.ad}`,
    serviceType: hizmet.ad,
    provider: { "@id": LOCALBUSINESS_ID },
    areaServed: ilce
      ? { "@type": "AdministrativeArea", name: `${ilce.ad}, ${isletme.adres.il}` }
      : { "@type": "City", name: isletme.adres.il },
    description: hizmet.ozet,
    image: `${SITE_URL}${hizmet.gorsel.src}`,
    url,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(items: { soru: string; cevap: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.soru,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.cevap,
      },
    })),
  };
}

/** Blog yazısı — yayıncı ve yazar işletmenin Organization kaydına @id ile bağlanır. */
export function blogPostingSchema(yazi: BlogYazi, kategori?: BlogKategori) {
  const url = `${SITE_URL}/blog/${yazi.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: yazi.baslik,
    description: yazi.ozet,
    image: `${SITE_URL}${yazi.gorsel.src}`,
    datePublished: yazi.yayinTarihi,
    dateModified: yazi.guncellemeTarihi ?? yazi.yayinTarihi,
    inLanguage: "tr-TR",
    ...(kategori ? { articleSection: kategori.ad } : {}),
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}
