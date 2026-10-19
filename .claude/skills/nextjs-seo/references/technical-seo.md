# Teknik SEO — sitemap, robots, render, Core Web Vitals

## 1. `app/sitemap.ts`

Next.js bunu `/sitemap.xml` olarak sunar. Veri kaynağından (hizmetler × konumlar) otomatik üret ki yeni sayfa eklendiğinde sitemap kendiliğinden güncellensin.

```ts
import type { MetadataRoute } from "next";
import { hizmetler } from "@/lib/data/hizmetler";
import { konumlar } from "@/lib/data/konumlar";

const BASE = "https://ornekservis.com.tr";

export default function sitemap(): MetadataRoute.Sitemap {
  const statik: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/hizmetler`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/hakkimizda`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/iletisim`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const hizmetSayfalari: MetadataRoute.Sitemap = hizmetler.map((h) => ({
    url: `${BASE}/hizmetler/${h.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const landingler: MetadataRoute.Sitemap = hizmetler.flatMap((h) =>
    konumlar.map((k) => ({
      url: `${BASE}/${h.slug}/${k.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return [...statik, ...hizmetSayfalari, ...landingler];
}
```

Çok büyük siteler (50.000+ URL) için sitemap index'e böl (`sitemap/[id].ts`). Bu proje o boyuta ulaşırsa ele al.

## 2. `app/robots.ts`

`/robots.txt` olarak sunulur. Sitemap'i işaret et.

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] }],
    sitemap: "https://ornekservis.com.tr/sitemap.xml",
    host: "https://ornekservis.com.tr",
  };
}
```

Not: Arama sonuçlarında görünmesini istediğin sayfaları ASLA disallow etme. AI/arama crawler'larını engelleme (indekslenmek istiyoruz).

## 3. Render stratejisi seçimi

- **SSG (statik):** İçerik nadiren değişiyor. Hizmet ve landing sayfalarının varsayılanı. En hızlısı, crawler dostu. `generateStaticParams` ile üret.
- **ISR (artımlı statik yenileme):** Çok kombinasyon var ve içerik ara sıra değişiyor. `export const revalidate = 3600` veya `dynamicParams` ile isteğe göre üret + önbelleğe al.
- **SSR (dinamik):** Her istek gerçekten farklı/kişiselleştirilmişse. Yerel hizmet sayfalarında genelde GEREKMEZ; gereksiz SSR hız ve indekslemeyi zorlaştırır.

Ana içerik Server Component'te render edilmeli ki crawler JavaScript çalıştırmadan görsün. Kritik metni `'use client'` bileşenlerinin arkasına saklama.

## 4. Core Web Vitals (sıralama faktörü)

Google hız/deneyim sinyallerini (LCP, INP, CLS) sıralamada kullanır. Hedef: Lighthouse yeşil, saha verisi (CrUX) "good".

**Görseller — `next/image`:**
```tsx
import Image from "next/image";

<Image
  src="/hero.jpg"
  alt="İstanbul teknik servis ekibi"
  width={1200}
  height={630}
  priority           // sadece hero/LCP görseli için
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```
- LCP görseli `priority`; diğerleri lazy (varsayılan).
- Her `<Image>` `width`/`height` (veya `fill` + kapsayıcı boyut) taşır → CLS = 0.
- Modern format (AVIF/WebP) `next/image` ile otomatik.

**Fontlar — `next/font`:** (self-host, layout shift yok)
```tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap" });
// <html className={inter.className}>
```

**JS'i azalt:** Server Component varsayılan; `'use client'`'ı minimuma indir. Ağır 3. parti scriptleri `next/script` ile `strategy="lazyOnload"`/`afterInteractive`. Analytics gibi şeyleri erken yükleme.

**INP:** Ağır client tarafı işlemlerden kaçın; interaktif parçaları küçük tut.

## 5. Erişilebilirlik & semantik (SEO'yu da destekler)

- Doğru başlık hiyerarşisi: sayfada tek `<h1>`, altında `<h2>/<h3>`.
- `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` kullan.
- Tüm görsellerde anlamlı `alt`.
- Linkler gerçek `<a>`/`<Link>`; tıklanabilir `<div>` değil.
- Renk kontrastı ve dokunma hedefleri mobilde yeterli.

## 6. HTTPS, yönlendirme, kanoniklik

- Tek tercih edilen host: www veya non-www birini seç, diğerini 301'le yönlendir. Karışık olmasın.
- Tüm trafik HTTPS.
- Slug değişirse eski URL'den yeniye 301 (`next.config` redirects veya middleware).
- 404 sayfası anlamlı olsun; kırık iç link bırakma.

## 7. i18n (şimdilik gerekmez)

Site tek dil (Türkçe). İleride çok dil gerekirse App Router `[locale]` segmenti + `hreflang` (bkz. `metadata.md` §8). Şimdilik `<html lang="tr">` yeterli.

## 8. Doğrulama araçları (kullanıcıya hatırlat)

- **Google Search Console:** Site doğrula, `sitemap.xml` gönder, "Sayfalar" ve "Zengin sonuçlar" raporlarını izle, URL Inspection ile indekslemeyi test et.
- **Lighthouse / PageSpeed Insights:** Performans + SEO skoru.
- **Rich Results Test:** JSON-LD doğrulaması.
- Yayın öncesi `next build` çıktısında sayfaların statik/dinamik durumunu kontrol et.
