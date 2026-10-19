# Yapısal Veri (JSON-LD) Şablonları

Yapısal veri, Google'ın sayfayı doğru anlamasını ve zengin sonuç (rich result) kazanmasını sağlar. Yerel hizmet sitesinde en kritik sinyallerden biridir; AI/arama motorları için sayfayı net bir varlık grafiğine dönüştürür.

**Kural:** JSON-LD'deki telefon, adres, hizmet adı, fiyat vb. sayfada GÖRÜNEN bilgiyle birebir aynı olmalı. Uydurma yorum/puan (AggregateRating) ekleme — gerçek değilse manuel ceza riski.

## Yeniden kullanılabilir bileşen: `components/seo/JsonLd.tsx`

```tsx
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // İçerik geliştirici tarafından üretiliyor, kullanıcı girdisi değil.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Kullanım (Server Component içinde):

```tsx
import { JsonLd } from "@/components/seo/JsonLd";

export default function Page() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      {/* sayfa içeriği */}
    </>
  );
}
```

## 1. Organization (anasayfa / kök layout)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Örnek Teknik Servis",
  "url": "https://ornekservis.com.tr",
  "logo": "https://ornekservis.com.tr/logo.png",
  "telephone": "+90-850-000-00-00",
  "sameAs": [
    "https://www.facebook.com/ornekservis",
    "https://www.instagram.com/ornekservis"
  ]
}
```

## 2. WebSite (anasayfa) — opsiyonel sitelinks arama kutusu

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Örnek Teknik Servis",
  "url": "https://ornekservis.com.tr",
  "inLanguage": "tr-TR"
}
```

## 3. LocalBusiness — EN ÖNEMLİSİ (iletişim, anasayfa, konum sayfaları)

Yerel hizmet işi için ana schema. `areaServed` ile hizmet bölgesini belirt. Gerçek NAP kullan.

```json
{
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": "https://ornekservis.com.tr/#localbusiness",
  "name": "Örnek Teknik Servis",
  "image": "https://ornekservis.com.tr/logo.png",
  "url": "https://ornekservis.com.tr",
  "telephone": "+90-850-000-00-00",
  "priceRange": "₺₺",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Örnek Mah. Servis Cad. No:1",
    "addressLocality": "Sultangazi",
    "addressRegion": "İstanbul",
    "postalCode": "34000",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 41.10,
    "longitude": 28.87
  },
  "areaServed": [
    { "@type": "City", "name": "İstanbul" }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      "opens": "08:00",
      "closes": "22:00"
    }
  ]
}
```

`@type` seçenekleri: genel için `LocalBusiness`; klima/kombi/ısıtma-soğutma için `HVACBusiness`; beyaz eşya/elektronik tamir için `ApplianceRepair` mevcut değilse `LocalBusiness` kullan. En yakın ve doğru tipi seç.

`areaServed` konum sayfalarında ilgili şehir/ilçeyle güncellenir (örn. `{ "@type": "City", "name": "Kadıköy" }`).

## 4. Service (hizmet ve hizmet×konum sayfaları)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Kombi Servisi",
  "provider": { "@id": "https://ornekservis.com.tr/#localbusiness" },
  "areaServed": { "@type": "City", "name": "İstanbul" },
  "description": "İstanbul geneli kombi bakım, arıza tespit ve onarım hizmeti. Aynı gün, garantili servis.",
  "url": "https://ornekservis.com.tr/hizmetler/kombi-servisi"
}
```

## 5. BreadcrumbList (tüm iç sayfalar)

Google sonuçlarında breadcrumb gösterir, tıklanmayı artırır. Ekrandaki breadcrumb ile eşleşmeli.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://ornekservis.com.tr" },
    { "@type": "ListItem", "position": 2, "name": "Hizmetler", "item": "https://ornekservis.com.tr/hizmetler" },
    { "@type": "ListItem", "position": 3, "name": "Kombi Servisi", "item": "https://ornekservis.com.tr/hizmetler/kombi-servisi" }
  ]
}
```

## 6. FAQPage (hizmet ve konum sayfalarında)

Sık sorulan sorular hem içerik hem zengin sonuç sağlar. Sorular gerçek ve sayfada görünür olmalı.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Kombi servisi aynı gün geliyor mu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Evet, İstanbul geneli talepler için genellikle aynı gün servis sağlıyoruz. Yoğunluğa göre randevu saatini telefonda netleştiriyoruz."
      }
    },
    {
      "@type": "Question",
      "name": "Servis ücreti ne kadar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Arıza tespiti sonrası net fiyat verilir. Onayınız olmadan işlem yapılmaz; işçilik garantilidir."
      }
    }
  ]
}
```

## 7. AggregateRating / Review — YALNIZCA gerçekse

Gerçek yorumların varsa `LocalBusiness` içine ekleyebilirsin. Uydurma puan EKLEME.

```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "reviewCount": "127"
}
```

## Sayfa tipine göre hangi schema

| Sayfa | Schema |
|------|--------|
| Anasayfa | Organization + WebSite + LocalBusiness |
| Hizmetler (liste) | BreadcrumbList |
| Hizmet detay | Service + BreadcrumbList (+ FAQPage) |
| Hizmet × konum landing | LocalBusiness(areaServed) + Service + BreadcrumbList + FAQPage |
| İletişim | LocalBusiness (tam NAP + openingHours + geo) |
| Hakkımızda | Organization |

## Doğrulama

Kod yazıldıktan sonra kullanıcıya hatırlat: yayına almadan JSON-LD'yi Google **Rich Results Test** ve **Schema Markup Validator** ile doğrulasın. Search Console'da "Zengin sonuçlar" raporlarını izlesin.
