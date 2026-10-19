# CLAUDE.md

Bu dosya, Claude Code'un bu projede nasıl çalışacağını tanımlar. Her oturumda otomatik okunur.

## Proje

Türkiye pazarına yönelik bir **teknik servis / yetkili servis** web sitesi (beyaz eşya, kombi, klima vb. tamir/servis hizmetleri). **Birincil hedef: Google'da yerel arama sonuçlarında ilk sırada çıkmak.** Bu yüzden SEO, projedeki her kararın önünde gelir — tasarım, mimari ve içerik SEO'yu destekleyecek şekilde kurgulanır.

Rakip referanslar (yerel SEO'da iyi konumlanmış siteler): merkezteknikservis.com.tr, caliskanteknikservis.com, merkez/netteservis.com.tr, yetkiliservisliste.com.tr. Bunları geçmek hedef.

## Teknoloji Yığını

- **Framework:** Next.js 16 (App Router). Pages Router KULLANMA.
- **Dil:** TypeScript (strict mode).
- **Stil:** Tailwind CSS.
- **Render:** Varsayılan Server Component. `'use client'` yalnızca gerçekten gerektiğinde (state, event handler, tarayıcı API'si).
- **Paket yöneticisi:** pnpm (yoksa npm).
- **Bundler:** Turbopack (Next 16 varsayılanı).

Not: Next.js sürüm/API detaylarında hafızana güvenme — emin değilsen `product-self-knowledge` mantığıyla önce doğrula veya resmi dokümana bak. `params` App Router'da artık `Promise`'tir, `await` edilmeli.

## En Önemli Kural: SEO Önce

Yeni bir sayfa, bileşen veya route eklerken **her zaman** `.claude/skills/nextjs-seo/SKILL.md` skill'ini uygula. İçinde metadata, yapısal veri (JSON-LD), yerel SEO mimarisi, teknik SEO ve Core Web Vitals için hazır kalıplar var. SEO'yu sonradan eklenecek bir iş olarak değil, sayfayı oluştururken yapılacak bir iş olarak ele al.

Kısa özet (detay skill'de):
- Her sayfada benzersiz `title` + `description` (Metadata API ile).
- Her hizmet ve konum sayfasında uygun JSON-LD (`LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`).
- `app/sitemap.ts` ve `app/robots.ts` her zaman güncel.
- Görsellerde `next/image`, fontlarda `next/font`. Layout kaymasını (CLS) önle.
- Semantik HTML (tek `<h1>`, mantıklı başlık hiyerarşisi).
- Türkçe içerik, doğal ve gerçek — anahtar kelime doldurma yok.

## Dizin Yapısı (hedef)

```
app/
  layout.tsx                 # kök layout: <html lang="tr">, global metadata, Organization JSON-LD
  page.tsx                   # anasayfa
  sitemap.ts                 # dinamik sitemap
  robots.ts                  # robots.txt
  (marketing)/
    hakkimizda/page.tsx
    iletisim/page.tsx
  hizmetler/
    page.tsx                 # tüm hizmetler
    [hizmet]/page.tsx        # örn. /hizmetler/kombi-servisi
  [hizmet]/[sehir]/page.tsx  # yerel landing: /kombi-servisi/istanbul  (mimari kararı SKILL.md'de)
components/
  seo/JsonLd.tsx             # yeniden kullanılabilir JSON-LD bileşeni
lib/
  seo/                       # metadata + schema yardımcıları
  data/                      # hizmet ve şehir/ilçe verisi
```

Kesin URL/route mimarisi (hizmet×konum kombinasyonu) `nextjs-seo` skill'inde `references/local-seo.md` içinde açıklanır. Route oluşturmadan önce onu oku.

## Kod Konvansiyonları

- TypeScript strict; `any` kullanma, gerçek tipler yaz.
- Server Component varsayılan; interaktivite için küçük client bileşenlerine böl.
- Metadata her zaman `export const metadata` veya `export async function generateMetadata` ile — asla client tarafı `<head>` hack'i yok.
- Veriyi (hizmetler, şehirler/ilçeler) `lib/data/` içinde tek kaynaktan yönet; hem sayfalar hem sitemap aynı kaynaktan beslensin.
- Yeni bağımlılık eklemeden önce gerçekten gerekli mi diye düşün; bundle boyutu CWV'yi etkiler.

## Çalışma Tarzı

- Yeni sayfa/route işi geldiğinde önce ilgili skill dosyalarını oku, sonra kod yaz.
- Büyük değişikliklerden önce planı kısaca özetle.
- Bir hizmet veya konum eklerken: sayfa + metadata + JSON-LD + sitemap girdisi + iç link — hepsini birlikte tamamla, yarım bırakma.

## Gerçekçi Beklenti

Teknik SEO mükemmel olsa bile Google sıralaması tek başına koda bağlı değildir: içerik kalitesi, Google Business Profile (Google İşletme Profili), gerçek yorumlar, yerel backlink'ler ve rekabet de belirleyicidir. Bu proje **teknik ve on-page tarafı %100 doğru** yapar; off-page tarafını (işletme profili, yorumlar, linkler) skill içinde ayrı bir kontrol listesiyle hatırlatır.
