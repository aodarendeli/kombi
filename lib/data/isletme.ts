// TODO: Adres, konum, sosyal medya ve kuruluş yılı alanları hâlâ placeholder.
// JSON-LD ve sayfa içeriği bu dosyadan beslenir — NAP (isim/adres/telefon)
// burada, sitede ve Google İşletme Profili'nde birebir aynı olmalı.
export const isletme = {
  ad: "EFL Teknik Servis",
  kisaAd: "EFL",
  telefonGorunen: "0555 018 40 29",
  telefonHref: "+905550184029", // tel: linki için, boşluksuz
  whatsappNumara: "905550184029", // wa.me linki ülke kodu (90) + başında 0 olmadan bekliyor
  eposta: "info@eflteknikservis.com", // TODO — e-posta hesabı açıldığında doğrula
  domain: "https://eflteknikservis.com",
  adres: {
    acikAdres: "TODO Mahalle, TODO Sokak No: 0", // TODO
    ilce: "Bahçelievler",
    il: "İstanbul",
    postaKodu: "34180", // TODO
  },
  geo: {
    // TODO — gerçek konum koordinatları (Google Maps'ten alınabilir)
    latitude: 41.0,
    longitude: 28.86,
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
  kurulusYili: 2015, // TODO
} as const;
