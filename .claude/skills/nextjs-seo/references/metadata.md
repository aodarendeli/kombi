# Metadata API Kalıpları (Next.js 16 App Router)

Metadata her zaman Server Component'te üretilir: statikse `export const metadata`, dinamikse `export async function generateMetadata`. `next/head` KULLANMA.

## 1. Kök layout metadata (`app/layout.tsx`)

`metadataBase` mutlaka ayarlanır (OG/canonical mutlak URL için). `title.template` ile marka son ekini otomatikleştir.

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://ornekservis.com.tr"),
  title: {
    default: "Örnek Teknik Servis – İstanbul Beyaz Eşya, Kombi, Klima Servisi",
    template: "%s | Örnek Teknik Servis",
  },
  description:
    "İstanbul geneli beyaz eşya, kombi ve klima teknik servisi. Aynı gün servis, güvenilir ustalar, garantili işçilik. Hemen arayın.",
  applicationName: "Örnek Teknik Servis",
  authors: [{ name: "Örnek Teknik Servis" }],
  generator: "Next.js",
  keywords: ["teknik servis", "kombi servisi", "klima servisi", "beyaz eşya servisi", "İstanbul"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://ornekservis.com.tr",
    siteName: "Örnek Teknik Servis",
    title: "Örnek Teknik Servis – İstanbul Teknik Servis Hizmetleri",
    description:
      "Beyaz eşya, kombi ve klima için aynı gün, garantili teknik servis. İstanbul geneli hizmet.",
    images: [{ url: "/og/anasayfa.jpg", width: 1200, height: 630, alt: "Örnek Teknik Servis" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Örnek Teknik Servis",
    description: "İstanbul geneli garantili teknik servis hizmetleri.",
    images: ["/og/anasayfa.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};
```

Kök layout `<html lang="tr">` içermeli:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
```

## 2. Statik sayfa metadata

Sabit sayfalarda (hakkımızda, iletişim) obje export et. Her sayfa BENZERSİZ title/description alır.

```tsx
export const metadata: Metadata = {
  title: "İletişim", // template ile "İletişim | Örnek Teknik Servis" olur
  description:
    "Örnek Teknik Servis iletişim bilgileri: telefon, adres ve çalışma saatleri. İstanbul geneli 7/24 servis talebi.",
  alternates: { canonical: "/iletisim" },
};
```

## 3. Dinamik sayfa metadata (`generateMetadata`)

Hizmet veya konum sayfaları gibi veriye bağlı sayfalarda kullan. **`params` artık `Promise`, `await` et.**

```tsx
import type { Metadata } from "next";
import { getHizmet } from "@/lib/data/hizmetler";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ hizmet: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet } = await params;
  const data = getHizmet(hizmet);
  if (!data) return {};

  const title = `${data.ad} – İstanbul ${data.ad} | Garantili Servis`;
  const description = `İstanbul geneli ${data.ad.toLowerCase()}. ${data.ozet} Aynı gün servis, garantili işçilik. Hemen arayın.`;

  return {
    title,
    description,
    alternates: { canonical: `/hizmetler/${hizmet}` },
    openGraph: {
      title,
      description,
      url: `https://ornekservis.com.tr/hizmetler/${hizmet}`,
      images: [{ url: data.ogImage ?? "/og/anasayfa.jpg", width: 1200, height: 630 }],
    },
  };
}
```

## 4. Hizmet × konum landing metadata

Yerel SEO'nun kalbi. Şablon üret ama **benzersizleştir** — her şehir/ilçe için farklı, gerçek metin.

```tsx
type Props = { params: Promise<{ hizmet: string; sehir: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hizmet, sehir } = await params;
  const h = getHizmet(hizmet);
  const s = getSehir(sehir);
  if (!h || !s) return {};

  const title = `${s.ad} ${h.ad} | ${s.ad} Bölgesinde Aynı Gün Servis`;
  const description = `${s.ad} ve çevresinde ${h.ad.toLowerCase()}. ${s.ad} bölgesine aynı gün, garantili teknik servis. Ustalarımız kapınızda. Hemen arayın: 0850 000 00 00`;

  return {
    title,
    description,
    alternates: { canonical: `/${hizmet}/${sehir}` },
  };
}
```

## 5. Title yazım kuralları

- 50–60 karakter hedefle (Google ~600px keser). Başa en önemli anahtar kelimeyi koy.
- Yerel sayfalarda kalıp: **`{Konum} {Hizmet} | {Fayda/CTA}`** → "Kadıköy Kombi Servisi | Aynı Gün Garantili Servis".
- Marka adı son ekini `template` hallediyor; title'da tekrar yazma.
- Her title benzersiz; iki sayfa aynı olamaz.

## 6. Description yazım kuralları

- 140–160 karakter. Anahtar kelime + konum + net fayda + CTA (hemen arayın / servis talep edin).
- Doğal Türkçe; tıklama çeken ama abartısız. Anahtar kelime doldurma yok.
- Her description benzersiz.

## 7. Canonical & query parametreleri

- Her sayfada `alternates.canonical` tanımlı olsun.
- Reklam/takip parametreli varyantlar (`?gad_source=`, `?gbraid=` vb.) asıl temiz URL'e canonical vermeli — kök layout'ta göreli canonical + `metadataBase` bunu mutlak URL'e çevirir. Aynı sayfanın parametreli hali ayrı indekslenmemeli.

## 8. Çok dilli / hreflang (gerekirse)

Site sadece Türkçe ise gerekmez. İleride İngilizce eklenecekse:

```tsx
alternates: {
  canonical: "/hizmetler/kombi-servisi",
  languages: {
    "tr-TR": "/hizmetler/kombi-servisi",
    "en-US": "/en/services/boiler-repair",
  },
},
```

## 9. viewport & tema (ayrı export)

Next 16'da `viewport` ayrı export'tur (metadata içinde değil):

```tsx
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d3b66",
};
```
