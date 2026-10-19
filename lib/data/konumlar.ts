export type Konum = {
  slug: string;
  ad: string;
  tip: "sehir" | "ilce" | "mahalle";
  ustSlug?: string; // "mahalle" ise bağlı olduğu ilçenin slug'ı
  oncelik?: boolean; // true ise anasayfa/footer gibi öne çıkan listelerde gösterilir
  giris: string; // konuma özel, benzersiz tanıtım paragrafı
  detay: string; // konuma özel ikinci paragraf (yerel referanslar)
  mahalleler?: string[]; // hizmet verilen alt bölgeler/mahalleler (varsa)
  sss: { soru: string; cevap: string }[]; // konuma özel SSS
};

const konumlar: Konum[] = [
  {
    slug: "istanbul",
    ad: "İstanbul",
    tip: "sehir",
    giris:
      "İstanbul'un Anadolu ve Avrupa yakasında, merkezden uzak ilçeler dahil geniş bir bölgede kombi ve klima teknik servis hizmeti veriyoruz.",
    detay:
      "Ekiplerimiz ilçe bazlı çalışır; talebinizi ilettiğinizde size en yakın bölgedeki teknisyen yönlendirilir, böylece randevu saatini kısaltır ve aynı gün servisi mümkün kılarız. Şu an öncelikli olarak Bahçelievler, Bağcılar, Bakırköy ve Küçükçekmece bölgelerinde yoğun şekilde hizmet veriyoruz; kapsama alanımız düzenli olarak genişliyor.",
    sss: [
      {
        soru: "İstanbul'un her ilçesine servis geliyor musunuz?",
        cevap:
          "Şu anda Bahçelievler, Bağcılar, Bakırköy ve Küçükçekmece bölgelerinde yoğun ve aynı gün servis veriyoruz; diğer bölgeler için lütfen telefonla uygunluk teyidi alın.",
      },
      {
        soru: "Randevu saatini nasıl belirliyorsunuz?",
        cevap:
          "Talebinizi aldıktan sonra bölgenize en yakın teknisyenin uygun olduğu en erken saati sizinle paylaşıyoruz.",
      },
    ],
  },
  {
    slug: "bagcilar",
    ad: "Bağcılar",
    tip: "ilce",
    oncelik: true,
    giris:
      "Bağcılar, İstanbul'un en yoğun nüfuslu ilçelerinden biri; çok katlı apartman ve site yapısı yoğun olduğu için kombi ve klima arızalarına hızlı müdahale özellikle önemli.",
    detay:
      "Yıldıztepe, Kirazlı, Göztepe Mahallesi, Merkez Mahallesi ve çevresindeki apartman bloklarında sık karşılaşılan sorun, eski bina tesisatına bağlı kombi basınç düşmesi ve baca çekiş problemleridir. M1 metro hattına yakın bölgelerde de yoğun şekilde hizmet veriyoruz.",
    mahalleler: [
      "Merkez Mahallesi",
      "Kirazlı",
      "Yıldıztepe",
      "Göztepe Mahallesi",
      "Demirkapı",
    ],
    sss: [
      {
        soru: "Bağcılar'da aynı gün kombi servisi mümkün mü?",
        cevap:
          "Evet, Bağcılar ve çevresinde yoğun şekilde hizmet verdiğimiz için taleplerin büyük kısmına aynı gün içinde yerinde müdahale ediyoruz.",
      },
      {
        soru: "Eski apartmanlarda kombi bakımı farklı mı yapılıyor?",
        cevap:
          "Bina yaşı ilerledikçe baca ve tesisatta biriken kir daha fazla olabiliyor; bu tip binalarda baca temizliği ve gaz basıncı kontrolüne ekstra özen gösteriyoruz.",
      },
    ],
  },
  {
    slug: "bahcelievler",
    ad: "Bahçelievler",
    tip: "ilce",
    oncelik: true,
    giris:
      "Bahçelievler, E-5 karayoluna ve metrobüs hattına yakın konumuyla İstanbul'un en yoğun geçiş ve yerleşim bölgelerinden biri; hem konutlarda hem iş yerlerinde düzenli kombi ve klima servis talebi alıyoruz.",
    detay:
      "Şirinevler ve Yenibosna'yı da kapsayan bu bölgede, sitelerde toplu bakım talepleri ile bireysel konutlardaki arıza servisini bir arada yürütüyoruz. Bölgedeki yoğun trafiğe rağmen randevu saatlerine bağlı kalarak zamanında adresinize ulaşmayı hedefliyoruz.",
    mahalleler: [
      "Zafer Mahallesi",
      "Kocasinan Merkez",
      "Siyavuşpaşa",
      "Yenibosna",
      "Şirinevler",
    ],
    sss: [
      {
        soru: "Bahçelievler'de site ve apartmanlara toplu bakım yapıyor musunuz?",
        cevap:
          "Evet, site yönetimleriyle koordineli şekilde blok bazlı toplu kombi/klima bakımı planlayabiliyoruz; talep için bize ulaşmanız yeterli.",
      },
      {
        soru: "E-5 üzerindeki iş yerlerine klima servisi veriyor musunuz?",
        cevap:
          "Evet, bölgedeki mağaza, ofis ve iş yerlerine split ve multi klima bakım/onarım hizmeti veriyoruz.",
      },
    ],
  },
  {
    slug: "sirinevler",
    ad: "Şirinevler",
    tip: "mahalle",
    oncelik: true,
    ustSlug: "bahcelievler",
    giris:
      "Şirinevler, metrobüs durağına yürüme mesafesindeki yoğun site ve apartman dokusuyla Bahçelievler'in en kalabalık mahallelerinden biri; kombi ve klima servis talepleri gün içinde sık geliyor.",
    detay:
      "Bölgedeki çok katlı sitelerde ortak kolonlu doğalgaz tesisatına bağlı kombilerde basınç ve verim sorunları öne çıkıyor; teknisyenlerimiz bu tür sitelerde daha önce çok sayıda çalışma yaptığı için bina tipine hakim şekilde hızlı müdahale ediyor.",
    sss: [
      {
        soru: "Şirinevler'deki sitelere ne kadar sürede geliyorsunuz?",
        cevap:
          "Bölgede yoğun çalıştığımız için randevu onaylandıktan sonra genellikle aynı gün içinde adresinize ulaşıyoruz.",
      },
      {
        soru: "Site yönetimiyle anlaşmalı çalışıyor musunuz?",
        cevap:
          "Talep halinde site yönetimleriyle iletişime geçip blok bazlı periyodik bakım planı oluşturabiliyoruz.",
      },
    ],
  },
  {
    slug: "yenibosna",
    ad: "Yenibosna",
    tip: "mahalle",
    oncelik: true,
    ustSlug: "bahcelievler",
    giris:
      "Yenibosna, TEM Otoyolu'na ve havalimanına yakınlığıyla hem yoğun konut hem de otel/iş merkezi yapısına sahip; bu çeşitlilik nedeniyle hem ev tipi kombiler hem ticari klima sistemleri için servis veriyoruz.",
    detay:
      "CNR Fuar Merkezi çevresindeki iş yerleri ve bölgedeki plaza/ofis binalarında multi split klima bakımı, konut bölgelerinde ise kombi arıza ve bakım talepleri yoğunlukta. Havalimanına yakınlık nedeniyle bölgedeki otellerde de klima bakım desteği sağlıyoruz.",
    sss: [
      {
        soru: "Yenibosna'da iş yerlerine (ofis/mağaza) klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, bölgedeki ofis, mağaza ve otellerin split/multi klima sistemlerine periyodik bakım ve arıza servisi veriyoruz.",
      },
      {
        soru: "Havalimanına yakın bölgelerde aynı gün servis mümkün mü?",
        cevap:
          "Evet, Yenibosna ve çevresinde yoğun çalıştığımız için uygun randevu saatinde aynı gün içinde hizmet verebiliyoruz.",
      },
    ],
  },
  {
    slug: "bakirkoy",
    ad: "Bakırköy",
    tip: "ilce",
    oncelik: true,
    giris:
      "Bakırköy, sahil şeridi ve merkezi konumuyla İstanbul'un köklü yerleşim bölgelerinden biri; hem eski apartmanlarda hem yeni sitelerde kombi ve klima servis talebi karşılıyoruz.",
    detay:
      "Ataköy'ü de kapsayan bu bölgede sahile yakın nemli hava koşulları klima ve dış ünitelerde korozyona yol açabiliyor; bakımlarda bu noktaya özellikle dikkat ediyoruz. Bakırköy merkez, İncirli ve Osmaniye çevresinde düzenli servis talebi alıyoruz.",
    mahalleler: ["Osmaniye", "İncirli", "Kartaltepe", "Yeşilyurt", "Ataköy"],
    sss: [
      {
        soru: "Sahile yakın bölgelerde klima dış ünitesi bakımı farklı mı?",
        cevap:
          "Nemli ve tuzlu hava dış ünite gövdesinde ve bağlantı noktalarında korozyonu hızlandırabilir; bölgedeki bakımlarda bu noktaları ekstra kontrol ediyoruz.",
      },
      {
        soru: "Bakırköy merkeze aynı gün kombi servisi geliyor musunuz?",
        cevap:
          "Evet, Bakırköy ve çevresinde yoğun çalıştığımız için talebinizi aldıktan sonra genellikle aynı gün içinde adresinize ulaşıyoruz.",
      },
    ],
  },
  {
    slug: "atakoy",
    ad: "Ataköy",
    tip: "mahalle",
    oncelik: true,
    ustSlug: "bakirkoy",
    giris:
      "Ataköy, geniş site ve marina çevresiyle Bakırköy'ün öne çıkan bölgelerinden biri; çok bloklu sitelerdeki kombi ve klima bakım/onarım talepleri düzenli olarak bize ulaşıyor.",
    detay:
      "Ataköy Konutları gibi büyük site yapılarında blok bazlı toplu bakım planlaması yapabiliyoruz; sahile yakınlığı nedeniyle klima dış ünitelerinde nem kaynaklı arızalara karşı bakımlarımızda ek kontrol uyguluyoruz.",
    sss: [
      {
        soru: "Ataköy'deki sitelere toplu bakım hizmeti veriyor musunuz?",
        cevap:
          "Evet, site yönetimiyle koordineli şekilde blok bazlı toplu kombi ve klima bakımı planlayabiliyoruz.",
      },
      {
        soru: "Marina çevresindeki dairelerde klima servis süresi ne kadar?",
        cevap:
          "Standart bir arıza tespiti ve onarım genellikle aynı ziyarette, ortalama 1-2 saat içinde tamamlanır.",
      },
    ],
  },
  {
    slug: "kucukcekmece",
    ad: "Küçükçekmece",
    tip: "ilce",
    oncelik: true,
    giris:
      "Küçükçekmece, göl kenarındaki geniş yerleşim alanı ve hızla gelişen yeni konut bölgeleriyle İstanbul'un en kalabalık ilçelerinden biri; kombi ve klima servis talebi hem eski hem yeni yapılarda yoğun.",
    detay:
      "Halkalı'yı da kapsayan bu geniş bölgede, yeni yapılan sitelerde daha çok klima montajı ve garanti sonrası bakım, eski mahallelerde ise kombi arıza ve periyodik bakım talepleri öne çıkıyor. Bölgedeki metro hattına yakın konut alanlarında düzenli olarak hizmet veriyoruz.",
    mahalleler: [
      "Halkalı",
      "Sefaköy",
      "Cennet Mahallesi",
      "Fatih Mahallesi",
      "Kartaltepe",
    ],
    sss: [
      {
        soru: "Küçükçekmece'de yeni sitelere klima montajı yapıyor musunuz?",
        cevap:
          "Evet, yeni teslim sitelerde split ve multi klima montajını kurallara uygun şekilde, vakumlama dahil eksiksiz yapıyoruz.",
      },
      {
        soru: "Göl çevresindeki bölgelere servis süresi ne kadar?",
        cevap:
          "Bölgede düzenli çalıştığımız için randevu sonrası genellikle aynı gün içinde adresinize ulaşıyoruz.",
      },
    ],
  },
  {
    slug: "halkali",
    ad: "Halkalı",
    tip: "mahalle",
    oncelik: true,
    ustSlug: "kucukcekmece",
    giris:
      "Halkalı, metro hattının son durağı olması ve son yıllarda hızla artan yeni konut projeleriyle Küçükçekmece'nin en gelişen bölgelerinden biri; yeni sitelerde klima montajı, konutlarda kombi bakım/arıza talebi bir arada.",
    detay:
      "Bölgedeki üniversite çevresi ve yeni TOKİ konutlarında hem bireysel daire hem toplu site bakımı yapıyoruz. Yeni yapılarda garanti kapsamı dışında kalan klima bakımlarını ve kombi periyodik bakımlarını üstleniyoruz.",
    sss: [
      {
        soru: "Halkalı'daki yeni sitelere kombi bakımı yapıyor musunuz?",
        cevap:
          "Evet, yeni teslim konutlarda periyodik kombi bakımı ve garanti sonrası arıza servisini yerinde sağlıyoruz.",
      },
      {
        soru: "Metro çevresindeki dairelere aynı gün servis mümkün mü?",
        cevap:
          "Evet, Halkalı ve çevresinde yoğun çalıştığımız için uygun randevu saatinde aynı gün içinde hizmet verebiliyoruz.",
      },
    ],
  },
  {
    slug: "esenler",
    ad: "Esenler",
    tip: "ilce",
    giris:
      "Esenler, İstanbul Otogarı'na ev sahipliği yapan, dar sokaklı eski yapı stoku ile yeni kentsel dönüşüm bölgelerinin bir arada bulunduğu yoğun nüfuslu bir ilçe; kombi ve klima servis talebi bina yaşına göre çeşitlilik gösteriyor.",
    detay:
      "Eski yapı stokunda kombi baca ve tesisat sorunları, yeni dönüşüm bölgelerinde ise klima montajı ve garanti sonrası bakım talepleri öne çıkıyor. Bağcılar'a komşu olması nedeniyle bölgeye zaten yoğun çalışan ekiplerimizle hızlı ulaşım sağlıyoruz.",
    mahalleler: ["Fevzi Çakmak", "Kemer", "Menderes", "Namık Kemal", "Tuna"],
    sss: [
      {
        soru: "Esenler'e aynı gün kombi servisi geliyor musunuz?",
        cevap:
          "Evet, komşu bölgelerdeki yoğun çalışmamız sayesinde Esenler'deki taleplere de genellikle aynı gün içinde ulaşabiliyoruz.",
      },
      {
        soru: "Eski yapılarda kombi baca kontrolü yapıyor musunuz?",
        cevap:
          "Evet, özellikle eski yapı stokunda baca çekişi ve gaz basıncı kontrolüne bakım sırasında ayrıca özen gösteriyoruz.",
      },
    ],
  },
  {
    slug: "gungoren",
    ad: "Güngören",
    tip: "ilce",
    giris:
      "Güngören, küçük yüzölçümüne rağmen yoğun nüfuslu, konut ile küçük atölye/imalat dokusunun iç içe geçtiği bir ilçe; hem ev tipi kombiler hem iş yerlerindeki klima sistemleri için servis veriyoruz.",
    detay:
      "Bahçelievler'e komşu olan bölgede apartman yoğunluğu yüksek, bu da bakım ve arıza taleplerinin gün içinde sık gelmesine yol açıyor. Güngören merkez ve çevresindeki iş yerlerinde de düzenli klima bakım desteği sağlıyoruz.",
    mahalleler: ["Merkez", "Gençosman", "Haznedar", "Tozkoparan", "Akıncılar"],
    sss: [
      {
        soru: "Güngören'deki iş yerlerine klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, bölgedeki küçük işletme ve atölyelerin klima bakım ve arıza servisini de üstleniyoruz.",
      },
      {
        soru: "Güngören'e ne kadar sürede ulaşıyorsunuz?",
        cevap:
          "Bahçelievler'de yoğun çalıştığımız için komşu bölge olan Güngören'e de genellikle aynı gün içinde ulaşabiliyoruz.",
      },
    ],
  },
  {
    slug: "zeytinburnu",
    ad: "Zeytinburnu",
    tip: "ilce",
    giris:
      "Zeytinburnu, sahil şeridi ve E-5/sahil yolu bağlantısıyla İstanbul'un yoğun yerleşim bölgelerinden biri; eski sanayi geçmişinden gelen atölyeler ile yeni konut sitelerinin bir arada olduğu karma bir yapıya sahip.",
    detay:
      "Bakırköy'e komşu olan bölgede, sahile yakın kesimlerde klima dış ünitelerinde nem kaynaklı bakım ihtiyacı, iç kesimlerdeki eski apartmanlarda ise kombi bakım ve arıza talepleri öne çıkıyor.",
    mahalleler: ["Kazlıçeşme", "Yeşiltepe", "Merkezefendi", "Beştelsiz", "Seyitnizam"],
    sss: [
      {
        soru: "Zeytinburnu sahil kesimine klima servisi veriyor musunuz?",
        cevap:
          "Evet, sahile yakın bölgelerde nem kaynaklı arızalara karşı bakımlarımızda ek kontrol uyguluyoruz.",
      },
      {
        soru: "Zeytinburnu'na aynı gün ulaşabiliyor musunuz?",
        cevap:
          "Bakırköy'de yoğun çalıştığımız için komşu bölge olan Zeytinburnu'ndaki taleplere de genellikle aynı gün içinde ulaşabiliyoruz.",
      },
    ],
  },
  {
    slug: "avcilar",
    ad: "Avcılar",
    tip: "ilce",
    giris:
      "Avcılar, deniz kıyısı konumu ve üniversite çevresiyle hem yerleşik aileler hem öğrenci nüfusunun yoğun olduğu bir ilçe; site ve apartman yoğunluğu nedeniyle kombi ve klima servis talebi düzenli olarak geliyor.",
    detay:
      "Küçükçekmece'ye komşu olan bölgede, öğrenci yoğun dairelerde daha çok arıza ve acil servis talebi, aile konutlarında ise periyodik bakım öne çıkıyor. Sahile yakın kesimlerde klima dış ünitesi bakımına ayrıca özen gösteriyoruz.",
    mahalleler: ["Merkez", "Firuzköy", "Ambarlı", "Cihangir", "Gümüşpala"],
    sss: [
      {
        soru: "Avcılar'da öğrenci evlerine hızlı servis mümkün mü?",
        cevap:
          "Evet, acil kombi/klima arızalarında öğrenci yoğun bölgelerde de genellikle aynı gün içinde yerinde müdahale ediyoruz.",
      },
      {
        soru: "Avcılar'a ne kadar sürede ulaşıyorsunuz?",
        cevap:
          "Küçükçekmece'de yoğun çalıştığımız için komşu bölge olan Avcılar'daki taleplere de genellikle aynı gün içinde ulaşabiliyoruz.",
      },
    ],
  },
];

// TODO: Backend/CMS hazır olduğunda bu fonksiyonların gövdesi `await fetch(...)`
// veya veritabanı sorgusuna dönüşecek. Sayfalar zaten bunları `await` ile
// çağırıyor, bu yüzden veri kaynağı değişse de çağıran kod değişmeyecek.

export async function getKonumlar(): Promise<Konum[]> {
  return konumlar;
}

export async function getKonum(slug: string): Promise<Konum | undefined> {
  const tumKonumlar = await getKonumlar();
  return tumKonumlar.find((k) => k.slug === slug);
}

export async function getAltKonumlar(ustSlug: string): Promise<Konum[]> {
  const tumKonumlar = await getKonumlar();
  return tumKonumlar.filter((k) => k.ustSlug === ustSlug);
}
