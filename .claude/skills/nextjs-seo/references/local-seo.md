# Türkiye Yerel SEO — Mimari ve Strateji

Yerel hizmet sitesinde Google'da ilk sıraya çıkmanın motoru **hizmet × konum landing sayfalarıdır**. Kullanıcı "kadıköy kombi servisi", "üsküdar klima servisi" gibi arar; her kombinasyon için hedefli, benzersiz bir sayfa gerekir.

## 1. URL / route mimarisi

İki geçerli desen var; **A önerilir** (daha kısa, anahtar-kelime-öncelikli URL).

**A) Konum köklü (önerilen):**
```
/                              anasayfa
/hizmetler                     tüm hizmetler
/hizmetler/kombi-servisi       hizmet detay (genel)
/kombi-servisi/istanbul        hizmet × şehir
/kombi-servisi/kadikoy         hizmet × ilçe
```
Route: `app/[hizmet]/[konum]/page.tsx` + `app/hizmetler/[hizmet]/page.tsx`.

**B) Hizmetler köklü:**
```
/hizmetler/kombi-servisi/kadikoy
```
Route: `app/hizmetler/[hizmet]/[konum]/page.tsx`.

Kural: URL'ler kısa, Türkçe karakter YOK (kadıköy → `kadikoy`), kelimeler tire ile, küçük harf. Bir slug'ı yayınladıktan sonra DEĞİŞTİRME (değişecekse 301 yönlendirme şart).

## 2. Statik üretim (SSG) + veri kaynağı

Hizmet ve konum listesini `lib/data/` içinde tek kaynaktan tut. Hem sayfaları hem sitemap'i besler.

```ts
// lib/data/hizmetler.ts
export const hizmetler = [
  { slug: "kombi-servisi", ad: "Kombi Servisi", ozet: "Kombi bakım, arıza ve onarım." },
  { slug: "klima-servisi", ad: "Klima Servisi", ozet: "Klima montaj, bakım ve gaz dolumu." },
  { slug: "beyaz-esya-servisi", ad: "Beyaz Eşya Servisi", ozet: "Buzdolabı, çamaşır/bulaşık makinesi tamiri." },
] as const;

// lib/data/konumlar.ts
export const konumlar = [
  { slug: "istanbul", ad: "İstanbul", tip: "sehir" },
  { slug: "kadikoy", ad: "Kadıköy", tip: "ilce", il: "İstanbul" },
  { slug: "uskudar", ad: "Üsküdar", tip: "ilce", il: "İstanbul" },
] as const;
```

Kombinasyonları `generateStaticParams` ile önceden üret:

```tsx
export function generateStaticParams() {
  return hizmetler.flatMap((h) =>
    konumlar.map((k) => ({ hizmet: h.slug, konum: k.slug }))
  );
}
```

Çok fazla kombinasyon (yüzlerce ilçe) varsa ISR kullan: en önemli birkaçını statik üret, geri kalanını `dynamicParams = true` ile isteğe göre üret ve önbelleğe al.

## 3. Landing sayfası içeriği (benzersizlik şart)

Google, şablondan üretilmiş yüzlerce neredeyse-aynı sayfayı "thin/doorway content" sayıp cezalandırır. Her landing sayfasında **gerçek, konuma özel** içerik olsun:

- Konum adı geçen doğal giriş paragrafı (o bölgeye özel: mahalleler, "aynı gün ulaşım", yerel referans).
- O hizmete özel: yaygın arızalar, süreç, garanti.
- Konuma özel SSS (FAQPage ile eşleşen).
- Hizmet verilen alt bölgeler/mahalleler listesi.
- Net CTA: tıkla-ara telefon + servis talep formu.
- İç linkler: aynı konumdaki diğer hizmetler + aynı hizmetin komşu konumları.

Minimum yol: her sayfaya en az birkaç paragraf özgün metin ve konuma özel 3–5 SSS. Tamamen otomatik, tek değişkenli kopya üretme.

## 4. Anahtar kelime kalıpları (Türkçe)

Kullanıcıların gerçekte aradığı kalıplar:

- `{ilçe} {hizmet}` → "kadıköy kombi servisi"
- `{ilçe} {marka} servisi` → "kadıköy arçelik servisi" (marka sayfaları eklenirse)
- `{hizmet} {şehir}` → "klima servisi istanbul"
- `en yakın {hizmet}`, `{hizmet} numarası`, `7/24 {hizmet}`, `aynı gün {hizmet}`

Bunları title, H1, ilk paragraf ve doğal biçimde metne yerleştir. **Doldurma yapma** — aynı ifadeyi tekrar tekrar sıkıştırma.

Not: "yetkili servis" ifadesi hukuki anlam taşır. Bir markanın gerçek yetkili servisi değilsen "yetkili servis" iddiasında bulunma; "özel servis", "teknik servis" gibi doğru ifadeler kullan. Yanıltıcı iddia hem yasal risk hem güven kaybıdır.

## 5. İç link stratejisi

- Anasayfadan tüm ana hizmetlere link.
- Her hizmet sayfasından popüler konum landing'lerine.
- Her landing'den: (a) aynı konumdaki diğer hizmetler, (b) aynı hizmetin komşu konumları, (c) ana hizmet sayfası (breadcrumb).
- Orphan (hiç link almayan) sayfa bırakma. Footer'da hizmet + öne çıkan bölge linkleri.

## 6. NAP tutarlılığı

İsim, Adres, Telefon (NAP) sitede, JSON-LD'de ve Google İşletme Profili'nde **birebir aynı** olmalı. Telefonu her sayfada tıkla-ara olarak ver:

```tsx
<a href="tel:+908500000000" aria-label="Hemen arayın">0850 000 00 00</a>
```

## 7. Off-page — koda girmez ama sıralamayı belirler (kullanıcıya hatırlat)

Teknik SEO mükemmel olsa da yerel sıralama büyük ölçüde bunlara bağlı. Kullanıcıya net biçimde ilet:

1. **Google İşletme Profili (Google Business Profile):** Doğrulanmış profil aç, kategori/hizmet/bölge doldur, foto ekle, NAP siteyle aynı olsun. Yerel "harita paketi" sıralamasının en büyük faktörü.
2. **Gerçek yorumlar:** Müşterilerden düzenli, gerçek Google yorumu topla ve yanıtla. Sahte yorum kullanma.
3. **Yerel dizinler/backlink:** Türkiye yerel rehberleri, sektör dizinleri, güvenilir yerel siteler.
4. **Tutarlılık:** Tüm platformlarda aynı NAP.
5. **Search Console + Analytics:** Site doğrulanır, sitemap gönderilir, indeksleme ve sorgular izlenir.

Site kodu bunları yapamaz; ama site bu sinyalleri (schema, NAP, hız, içerik) destekleyecek şekilde kurulur.
