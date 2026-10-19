# SEO Kontrol Listesi

## Her sayfa için (yayına almadan geç)

- [ ] Benzersiz `title` (50–60 karakter, önemli anahtar kelime başta)
- [ ] Benzersiz `description` (140–160 karakter, konum + fayda + CTA)
- [ ] `alternates.canonical` tanımlı
- [ ] Tam olarak bir `<h1>`, ana anahtar kelimeyi içeriyor
- [ ] Mantıklı `<h2>/<h3>` hiyerarşisi
- [ ] Sayfa tipine uygun JSON-LD eklendi ve sayfa içeriğiyle tutarlı
- [ ] Breadcrumb (ekranda + BreadcrumbList schema)
- [ ] Görseller `next/image`, `alt` metinleri anlamlı, boyutlar tanımlı (CLS yok)
- [ ] LCP görseli `priority`
- [ ] İç linkler eklendi (sayfa orphan değil), tıkla-ara telefon var
- [ ] Türkçe içerik doğal ve özgün (doldurma/kopya yok)
- [ ] `app/sitemap.ts`'e girdi eklendi (veya otomatik geliyor, doğrulandı)
- [ ] `'use client'` gereksiz yere kullanılmadı; ana içerik server'da render

## Hizmet × konum landing için ek

- [ ] İçerik konuma özel ve benzersiz (thin/doorway değil)
- [ ] Konuma özel 3–5 SSS + FAQPage schema
- [ ] `LocalBusiness.areaServed` doğru konumla güncellendi
- [ ] Komşu konum ve diğer hizmetlere iç link
- [ ] NAP siteyle ve İşletme Profili'yle birebir aynı
- [ ] "Yetkili servis" ifadesi yalnızca gerçekse kullanıldı

## Site geneli (lansman öncesi)

- [ ] `<html lang="tr">`
- [ ] `metadataBase` ayarlı
- [ ] `app/robots.ts` doğru, sitemap'i işaret ediyor, indekslenecek sayfa engellenmemiş
- [ ] www / non-www tercihi seçildi, diğeri 301
- [ ] Tüm trafik HTTPS
- [ ] 404 sayfası anlamlı, kırık link yok
- [ ] Fontlar `next/font` (layout shift yok)
- [ ] Lighthouse: Performance + SEO yeşil; CLS ~0
- [ ] `next build` temiz; sayfalar beklenen render moduyla üretiliyor
- [ ] Query parametreli varyantlar (reklam linkleri) asıl sayfaya canonical veriyor

## Off-page (kod dışı — kullanıcıya hatırlat)

- [ ] Google Search Console: doğrulandı, sitemap gönderildi
- [ ] Google İşletme Profili: açıldı, doğrulandı, NAP tutarlı, kategori/foto dolu
- [ ] Gerçek Google yorumları toplanıyor ve yanıtlanıyor
- [ ] Yerel dizin/backlink çalışması başladı
- [ ] Analytics kurulu

## Yayın sonrası izleme

- [ ] Search Console'da indeksleme durumu (Sayfalar raporu)
- [ ] Zengin sonuçlar raporunda hata yok
- [ ] Hedef sorgularda sıralama ve tıklama takibi
- [ ] Core Web Vitals saha verisi "good"
