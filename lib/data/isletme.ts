// TODO: Sosyal medya ve Google İşletme Profili linki kullanıcıdan gelecek; kuruluş yılı geçici.
// JSON-LD ve sayfa içeriği bu dosyadan beslenir — NAP (isim/adres/telefon)
// burada, sitede ve Google İşletme Profili'nde birebir aynı olmalı.
export const isletme = {
  ad: "EFL Teknik Servis",
  kisaAd: "EFL",
  telefonGorunen: "0555 018 40 29",
  telefonHref: "+905550184029", // tel: linki için, boşluksuz
  whatsappNumara: "905550184029", // wa.me linki ülke kodu (90) + başında 0 olmadan bekliyor
  eposta: "info@eflteknikservis.com", // TODO — e-posta hesabı açıldığında doğrula
  domain: "https://eflteknikservis.com.tr",
  adres: {
    acikAdres: "Şirinevler Mahallesi, Mahmutbey 9. Sokak No: 40",
    ilce: "Bahçelievler",
    il: "İstanbul",
    postaKodu: "34188",
  },
  geo: {
    // Mahmutbey 9. Sk. No:40 — Google Haritalar'ın adres için döndürdüğü nokta.
    // Google İşletme Profili açılınca oradaki pin ile birebir aynı olmalı.
    latitude: 40.99859,
    longitude: 28.84574,
  },
  calismaSaatleri: {
    metin: "Her gün 08:00 – 22:00",
    gunler: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    acilis: "08:00",
    kapanis: "22:00",
  },
  sosyalMedya: {
    instagram: "", // TODO
    facebook: "", // TODO
  },
  googleIsletmeProfiliUrl: "", // TODO — Google İşletme Profili linki
  kurulusYili: 2015, // GEÇİCİ — kullanıcı onayıyla; gerçek kuruluş yılıyla değiştirin (sitede "X+ yıl" olarak görünür)
} as const;
