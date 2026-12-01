import type { Yorum } from "@/lib/data/yorumlar";

// ⚠️ ÖRNEK VERİ — gerçek müşteri yorumu DEĞİLDİR.
// Yalnızca yorum bölümünün tasarımını geliştirirken görmek için var;
// production build'de otomatik gizlenir (bkz. lib/data/yorumlar.ts).
// Gerçek yorumlar gelmeye başladığında bu dosya silinebilir.

export const ornekYorumlar: Yorum[] = [
  {
    id: "ornek-1",
    ad: "Ayşe K.",
    ilceSlug: "bahcelievler",
    hizmetSlug: "kombi-servisi",
    puan: 5,
    metin:
      "Akşam saatlerinde kombimiz E01 hatası verip kapandı. Aradıktan iki saat sonra teknisyen geldi, ateşleme elektrodunu değiştirdi. Değişimden önce fiyatı söyledi, sürpriz yok. Çok memnun kaldık.",
    tarih: "2026-10-12",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-2",
    ad: "Mehmet Y.",
    ilceSlug: "bakirkoy",
    hizmetSlug: "klima-servisi",
    puan: 5,
    metin:
      "Salondaki klima su damlatıyordu. Drenaj hattının tıkalı olduğunu gösterdi, temizledi ve filtreleri de yıkadı. Ekstra bir şey satmaya çalışmadı, bu çok hoşuma gitti.",
    tarih: "2026-09-28",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-3",
    ad: "Zeynep A.",
    ilceSlug: "basaksehir",
    hizmetSlug: "petek-temizligi",
    puan: 5,
    metin:
      "Peteklerin alt kısmı ısınmıyordu. Makineli petek temizliği yaptılar, çıkan çamuru bize de gösterdiler. Ev artık çok daha çabuk ısınıyor.",
    tarih: "2026-10-03",
    kaynak: "site",
    ornek: true,
  },
  {
    id: "ornek-4",
    ad: "Hasan T.",
    ilceSlug: "esenyurt",
    hizmetSlug: "klima-montaji",
    puan: 4,
    metin:
      "Yeni aldığımız klimanın montajını yaptılar; vakumlama dahil işi düzgün yaptılar. Randevu saatinden yarım saat geç geldiler ama önceden haber verdiler. İşçilik olarak gayet iyi.",
    tarih: "2026-08-19",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-5",
    ad: "Elif D.",
    ilceSlug: "bagcilar",
    hizmetSlug: "kombi-servisi",
    puan: 5,
    metin:
      "Kombinin basıncı sürekli düşüyordu, iki farklı servis çözemedi. Genleşme tankındaki sorunu buldular ve aynı gün çözdüler. Bir haftadır hiç basınç düşmedi.",
    tarih: "2026-09-07",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-6",
    ad: "Burak S.",
    ilceSlug: "sisli",
    hizmetSlug: "klima-gaz-dolumu",
    puan: 5,
    metin:
      "Ofisteki klima soğutmuyordu. Önce kaçak testi yaptılar, kaçağı giderdikten sonra gazı doldurdular. Direkt gaz basıp geçmemeleri güven verdi.",
    tarih: "2026-07-22",
    kaynak: "site",
    ornek: true,
  },
  {
    id: "ornek-7",
    ad: "Fatma Ö.",
    ilceSlug: "kucukcekmece",
    hizmetSlug: "kombi-servisi",
    puan: 5,
    metin:
      "Kış öncesi yıllık bakım için çağırdım. Baca bağlantısını, gaz ayarını kontrol ettiler, yaptıkları her şeyi tek tek anlattılar. Fiyat da makuldü.",
    tarih: "2026-10-16",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-8",
    ad: "Murat E.",
    ilceSlug: "beylikduzu",
    hizmetSlug: "klima-servisi",
    puan: 4,
    metin:
      "Dış ünite çok ses yapıyordu, fan motoru değişti. Parça ertesi gün geldiği için iki ziyarette bitti ama sonuç olarak sorun çözüldü.",
    tarih: "2026-08-30",
    kaynak: "google",
    ornek: true,
  },
  {
    id: "ornek-9",
    ad: "Selin B.",
    ilceSlug: "zeytinburnu",
    hizmetSlug: "kombi-servisi",
    puan: 5,
    metin:
      "Sıcak su gelmiyordu, üç yollu vana arızalıymış. Teknisyen çok kibar ve temizdi, işi bitirince etrafı da toparladı. Kesinlikle tavsiye ederim.",
    tarih: "2026-09-19",
    kaynak: "site",
    ornek: true,
  },
];
