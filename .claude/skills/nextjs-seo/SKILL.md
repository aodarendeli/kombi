---
name: nextjs-seo
description: Next.js 16 App Router projesinde SEO uygular — metadata, JSON-LD yapısal veri, sitemap/robots, yerel (Türkiye) SEO mimarisi ve Core Web Vitals. Bir sayfa, route, hizmet, konum landing sayfası, layout, sitemap ya da meta etiket ekleneceği/değiştirileceği HER durumda mutlaka bu skill'i kullan. Kullanıcı "SEO", "Google'da çıkmak", "sıralama", "meta", "başlık", "schema", "yerel arama", "hizmet sayfası" demese bile; yeni sayfa veya route üretiyorsan bu skill devrededir. Özellikle teknik servis / yetkili servis gibi yerel hizmet siteleri içindir.
---

# Next.js SEO (App Router, Türkiye Yerel Hizmet)

Bu skill, Next.js 16 App Router ile kurulan bir yerel hizmet sitesinde (teknik servis / yetkili servis) Google'da üst sıralara çıkmak için gereken **teknik + on-page SEO**'yu uygular. Amaç: her sayfa doğru metadata, temiz yapısal veri, hızlı yükleme ve sağlam yerel sinyallerle üretilsin.

## Ne zaman kullanılır

Aşağıdakilerden HERHANGİ biri geçerliyse bu skill uygulanır:
- Yeni `page.tsx` / `layout.tsx` / route oluşturma
- Bir hizmet ekleme (kombi servisi, klima servisi vb.)
- Bir konum/landing sayfası ekleme (şehir/ilçe bazlı)
- `sitemap.ts`, `robots.ts`, canonical, hreflang işleri
- Metadata (title/description/OG) yazma veya düzenleme
- JSON-LD / schema ekleme
- Performans / Core Web Vitals iyileştirme

## Çalışma sırası (her sayfa için)

Bir sayfa üretirken bu adımları **birlikte** tamamla — SEO'yu sonraya bırakma:

1. **Render stratejisini seç.** İçerik nadiren değişiyorsa statik (SSG). Sık değişen/çok sayıda kombinasyon varsa ISR. Detay: `references/technical-seo.md`.
2. **Metadata yaz.** Her sayfada benzersiz `title` + `description`, canonical, OG/Twitter. Kalıplar: `references/metadata.md`.
3. **Yapısal veri ekle.** Sayfa tipine uygun JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`). Kalıplar: `references/structured-data.md`.
4. **Semantik HTML kur.** Tek `<h1>`, mantıklı `<h2>/<h3>` hiyerarşisi, anlamlı `<nav>`, `<main>`, `<article>`, `<footer>`.
5. **Yerel sinyalleri yerleştir.** NAP (isim-adres-telefon) tutarlı, tıkla-ara telefon, hizmet + konum anahtar kelimeleri doğal biçimde. Detay: `references/local-seo.md`.
6. **Görsel/font optimize et.** `next/image` + `next/font`, boyutlar tanımlı (CLS yok).
7. **Sitemap'i güncelle.** Yeni route'u `app/sitemap.ts`'e ekle (veri kaynağından otomatik geliyorsa doğrula).
8. **İç link kur.** Yeni sayfayı ilgili sayfalardan ve tersinden linkle (orphan sayfa bırakma).
9. **Kontrol listesini geç.** `references/checklist.md`.

## Referans dosyaları

Detaylı kalıp ve şablonlar burada. İlgili işe girmeden önce ilgili dosyayı OKU:

- **`references/metadata.md`** — Metadata API: kök metadata, `generateMetadata`, title template, canonical, OG/Twitter, dil/hreflang. Metadata yazacağın her an oku.
- **`references/structured-data.md`** — Kopyalanabilir JSON-LD şablonları (Organization, WebSite, LocalBusiness, Service, FAQPage, BreadcrumbList, AggregateRating/Review) ve `JsonLd` bileşeni. Schema ekleyeceğin her an oku.
- **`references/local-seo.md`** — Türkiye yerel SEO: hizmet×konum URL mimarisi, anahtar kelime kalıpları, iç link stratejisi, Google İşletme Profili ve off-page hatırlatmaları. Route mimarisi kurmadan önce oku.
- **`references/technical-seo.md`** — `sitemap.ts`, `robots.ts`, render stratejisi (SSG/ISR/SSR), Core Web Vitals, görsel/font, i18n. Teknik altyapı işlerinde oku.
- **`references/checklist.md`** — Sayfa başına ve lansman öncesi SEO kontrol listesi. Bir iş bitince geç.

## Temel kurallar (asla ihlal etme)

- **Benzersizlik:** İki sayfa aynı `title` veya `description`'a sahip olamaz. Şablon üretiyorsan değişkenlerle benzersizleştir.
- **Tek H1:** Her sayfada tam olarak bir `<h1>`; ana anahtar kelimeyi içersin.
- **Client tarafı meta yok:** Metadata her zaman Server Component'te `metadata` export'u veya `generateMetadata` ile üretilir.
- **Gerçek içerik:** Anahtar kelime doldurma (keyword stuffing) yapma. Metin Türkçe, doğal, kullanıcıya faydalı olsun. Google yapay/spam içeriği cezalandırır.
- **Canonical her sayfada** tanımlı; query parametreli varyantlar (örn. `?gad_source=...`) asıl sayfaya canonical ile işaret eder.
- **Mobil öncelik:** Google mobil-öncelikli indeksler. Her şey mobilde hızlı ve kullanılabilir olmalı.
- **JSON-LD ile sayfa içeriği tutarlı:** Schema'da yazan telefon/adres/hizmet, sayfada görünen bilgiyle birebir aynı olmalı (uyumsuzluk manuel işlem riski doğurur).

## Hızlı karar rehberi

- Anasayfa → `Organization` + `WebSite` (+ `LocalBusiness` ana şube) JSON-LD, marka + ana hizmet + şehir odaklı title.
- Hizmet sayfası (`/hizmetler/kombi-servisi`) → `Service` + `BreadcrumbList` (+ varsa `FAQPage`).
- Hizmet×konum landing (`/kombi-servisi/istanbul`) → `LocalBusiness` (areaServed) + `Service` + `BreadcrumbList` + `FAQPage`. Yerel SEO'nun ana silahı bu sayfalar; kaliteli ve benzersiz içerik şart.
- İletişim → `LocalBusiness` (tam NAP, `openingHours`, `geo`).
- Hakkımızda / kurumsal → `Organization`.

Off-page tarafı (Google İşletme Profili, yorumlar, backlink) koda girmez ama sıralamayı belirler — `references/local-seo.md` sonundaki hatırlatmaları kullanıcıya ilet.
