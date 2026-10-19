import { isletme } from "@/lib/data/isletme";
import type { Hizmet } from "@/lib/data/hizmetler";
import type { Konum } from "@/lib/data/konumlar";
import { SITE_URL } from "@/lib/seo/config";

const LOCALBUSINESS_ID = `${SITE_URL}/#localbusiness`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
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

export function localBusinessSchema(konum?: Konum) {
  const alanAdi = konum && konum.tip !== "sehir" ? konum.ad : isletme.adres.il;
  const alanTipi = konum?.tip === "ilce" || konum?.tip === "mahalle" ? "Place" : "City";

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
    areaServed: [{ "@type": alanTipi, name: alanAdi }],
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
  const alan = konum && konum.tip !== "sehir" ? konum.ad : isletme.adres.il;
  const url = konum
    ? `${SITE_URL}/${hizmet.slug}/${konum.slug}`
    : `${SITE_URL}/hizmetler/${hizmet.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: hizmet.ad,
    provider: { "@id": LOCALBUSINESS_ID },
    areaServed: { "@type": "Place", name: alan },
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
