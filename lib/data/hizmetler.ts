export type Hizmet = {
  slug: string;
  ad: string;
  tekil: string; // "kombi servisi" gibi küçük harfli kullanım için
  kategori: "kombi" | "klima";
  ikon: "Flame" | "Snowflake" | "Sparkles" | "Droplet" | "Wrench";
  gorsel: { src: string; alt: string };
  ozet: string;
  kisaOzet: string; // menü gibi dar alanlar için 3-6 kelimelik açıklama
  aciklama: string[];
  belirtiBasligi?: string; // varsayılan: "Sık Karşılaşılan Arızalar"
  yayginArizalar: string[];
  surec: { baslik: string; aciklama: string }[];
  sss: { soru: string; cevap: string }[];
};

const hizmetler: Hizmet[] = [
  {
    slug: "kombi-servisi",
    ad: "Kombi Servisi",
    tekil: "kombi servisi",
    kategori: "kombi",
    ikon: "Flame",
    gorsel: {
      src: "/images/kombi-servisi.jpg",
      alt: "Teknisyenin pense ile kombi tesisat bağlantısını sıkması",
    },
    kisaOzet: "Bakım, arıza tespiti ve onarım",
    ozet:
      "Kombi bakımı, arıza tespiti ve onarımı — tüm marka kombilerde aynı gün teknik servis.",
    aciklama: [
      "Kombiler kış aylarında en çok arızalanan ve en çabuk müdahale gerektiren cihazlardır. Isınma kesildiğinde ya da sıcak su gelmediğinde beklemek istemezsiniz — ekibimiz arıza bildiriminden sonra aynı gün içinde adresinize gelerek sorunu yerinde tespit eder.",
      "Yaygın kombi markalarının (Vaillant, Bosch, Baymak, Demirdöküm, Buderus, Ferroli, ECA ve diğerleri) bakım, onarım ve periyodik servisiyle ilgileniyoruz. Arıza tespiti ücretsizdir; onarıma yalnızca siz onay verdikten sonra başlanır.",
      "Yıllık periyodik kombi bakımı, hem cihaz ömrünü uzatır hem de karbonmonoksit gibi güvenlik risklerini önler. Bacalı ve hermetik kombilerde baca temizliği, gaz basıncı ayarı, eşanjör temizliği ve genleşme tankı kontrolü bakım kapsamındadır.",
    ],
    yayginArizalar: [
      "Kombi ısınmıyor veya yeterince ısıtmıyor",
      "Sıcak su gelmiyor / su ısınmıyor",
      "Kombi sürekli basınç düşürüyor veya su kaybediyor",
      "Kombi ateşlemiyor, arıza kodu (E01, E03, E10 vb.) veriyor",
      "Kombi çalışırken anormal ses yapıyor",
      "Kombi sık sık kendiliğinden kapanıyor",
    ],
    surec: [
      {
        baslik: "Talep ve randevu",
        aciklama:
          "Telefonla veya formdan talebinizi iletin, adresinize en yakın uygun saati birlikte belirleyelim.",
      },
      {
        baslik: "Yerinde arıza tespiti",
        aciklama:
          "Teknisyenimiz cihazı yerinde inceler, arızayı ve gerekli işlemi net şekilde açıklar.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama:
          "Tespit sonrası net fiyat sunulur; onayınız olmadan hiçbir parça değişimi veya onarım yapılmaz.",
      },
      {
        baslik: "Onarım ve garanti",
        aciklama:
          "Onarım yerinde tamamlanır, yapılan işçilik ve kullanılan parçalar garanti kapsamına alınır.",
      },
    ],
    sss: [
      {
        soru: "Kombi arızası için aynı gün servis geliyor musunuz?",
        cevap:
          "Evet, İstanbul geneli taleplerde genellikle aynı gün içinde adresinize ulaşıyoruz. Yoğunluğa göre randevu saatini telefonda netleştiriyoruz.",
      },
      {
        soru: "Arıza tespiti ücretli mi?",
        cevap:
          "Arıza tespiti ücretsizdir. Onarım için net fiyat, tespit sonrasında ve sizin onayınızla belirlenir.",
      },
      {
        soru: "Hangi marka kombilere bakıyorsunuz?",
        cevap:
          "Vaillant, Bosch, Baymak, Demirdöküm, Buderus, Ferroli, ECA başta olmak üzere piyasadaki yaygın marka ve modellerin tamamına teknik servis veriyoruz.",
      },
      {
        soru: "Kombi bakımı yılda kaç kez yapılmalı?",
        cevap:
          "Periyodik kombi bakımının kış sezonu başlamadan önce, yılda en az bir kez yapılması önerilir. Bu, hem verimliliği artırır hem beklenmedik arızaları azaltır.",
      },
      {
        soru: "Yaptığınız işçilikte garanti var mı?",
        cevap:
          "Evet, yapılan onarım ve değişen parçalar garanti kapsamındadır. Garanti süresi ve kapsamı servis öncesi tarafınıza bildirilir.",
      },
    ],
  },
  {
    slug: "petek-temizligi",
    ad: "Petek Temizliği",
    tekil: "petek temizliği",
    kategori: "kombi",
    ikon: "Sparkles",
    gorsel: {
      src: "/images/petek-temizligi.jpg",
      alt: "Pencere altındaki döküm petek (radyatör)",
    },
    kisaOzet: "Makineli petek ve tesisat temizliği",
    ozet:
      "Kalorifer peteklerinde biriken kireç, pas ve çamurun temizlenmesi — ısınma verimini artırır, gaz faturasını düşürür.",
    aciklama: [
      "Zamanla petek ve tesisat içinde biriken pas, kireç ve çamur, sıcak suyun peteklerde düzgün dolaşmasını engeller. Bu durumda petek alt kısmı soğuk üst kısmı sıcak kalır, oda geç ısınır ve kombi normalden daha sık çalışarak daha fazla gaz tüketir.",
      "Petek temizliğinde, sistem içindeki kirli su özel ekipmanla tahliye edilir, tesisat basınçlı su/kimyasal sirkülasyonla yıkanır ve gerekiyorsa petekler tek tek sökülerek temizlenir. İşlem sonunda sistem temiz suyla doldurulur ve kombi tekrar devreye alınır.",
      "Petek temizliği; ısınma sorunu yaşayan, gaz faturası önceki yıllara göre artan ya da 5 yıldan uzun süredir hiç bakım yaptırmamış tesisatlarda özellikle önerilir. Kombi periyodik bakımıyla birlikte yaptırıldığında verim artışı daha belirgin olur.",
    ],
    belirtiBasligi: "Petek Temizliği Gerektiren Belirtiler",
    yayginArizalar: [
      "Petek alt kısmı soğuk, üst kısmı sıcak kalıyor",
      "Odalar eskisi kadar hızlı ısınmıyor",
      "Bazı odalar diğerlerinden belirgin şekilde soğuk kalıyor",
      "Kombi daha sık devreye giriyor, gaz tüketimi arttı",
      "Peteklerde su sesi veya gıcırtı var",
    ],
    surec: [
      {
        baslik: "Talep ve randevu",
        aciklama:
          "Talebinizi iletin, tesisatınıza uygun randevu saatini birlikte belirleyelim.",
      },
      {
        baslik: "Yerinde inceleme",
        aciklama:
          "Teknisyenimiz petek ve kombi tesisatını kontrol eder, kirlilik seviyesini yerinde değerlendirir.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama:
          "İnceleme sonrası net fiyat sunulur; onayınız olmadan işleme başlanmaz.",
      },
      {
        baslik: "Temizlik ve test",
        aciklama:
          "Tesisat yıkanır, sistem yeniden doldurulur ve kombi devreye alınarak ısınma performansı test edilir.",
      },
    ],
    sss: [
      {
        soru: "Petek temizliği ne kadar sürede bir yapılmalı?",
        cevap:
          "Tesisatın yaşına ve su kalitesine bağlı olarak genellikle 3-5 yılda bir öneriyoruz; ısınma sorunu varsa daha erken de yapılabilir.",
      },
      {
        soru: "Petek temizliği kombiye zarar verir mi?",
        cevap:
          "Hayır, doğru ekipman ve yöntemle yapılan petek temizliği kombiye zarar vermez; aksine tesisattaki kirin kombiye zarar vermesini önler.",
      },
      {
        soru: "İşlem ne kadar sürüyor?",
        cevap:
          "Daire büyüklüğüne ve petek sayısına göre değişmekle birlikte ortalama 2-4 saat içinde tamamlanıyor.",
      },
      {
        soru: "Petek temizliğini kombi bakımıyla birlikte yaptırabilir miyim?",
        cevap:
          "Evet, aynı ziyarette kombi periyodik bakımı ile petek temizliğini birlikte planlayabiliyoruz.",
      },
    ],
  },
  {
    slug: "klima-servisi",
    ad: "Klima Servisi",
    tekil: "klima servisi",
    kategori: "klima",
    ikon: "Snowflake",
    gorsel: {
      src: "/images/klima-servisi.jpg",
      alt: "Salon duvarına monte edilmiş split klima iç ünitesi",
    },
    kisaOzet: "Bakım, arıza tespiti ve onarım",
    ozet:
      "Klima montajı, bakımı, gaz dolumu ve arıza onarımı — split ve multi sistemlerde uzman servis.",
    aciklama: [
      "Klimalar özellikle yaz aylarında yoğun kullanılır ve düzenli bakım yapılmadığında hem verimini kaybeder hem de sağlıksız hava dolaşımına yol açar. Ekibimiz split, multi ve salon tipi klimalarda montaj, bakım ve arıza onarımı hizmeti verir.",
      "Yeni klima montajında iç-dış ünite yerleşimi, boru hattı ve vakum işlemi kurallarına uygun şekilde yapılır; hatalı montaj ileride gaz kaçağı ve verim kaybının en sık sebebidir. Mevcut klimalarda ise filtre temizliği, gaz basıncı kontrolü, gaz dolumu ve elektronik kart arızaları gibi işlemleri gerçekleştiriyoruz.",
      "Sezon başında yaptırılan klima bakımı, yüksek elektrik faturasının ve yaz ortasında arıza yaşamanın önüne geçer. Gaz kaçağı şüphesi, su damlatma, soğutmama gibi durumlarda aynı gün yerinde müdahale sağlıyoruz.",
    ],
    yayginArizalar: [
      "Klima soğutmuyor veya yeterince soğutmuyor",
      "Klimadan su damlıyor / su sızıntısı var",
      "Klima çalışırken garip ses veya koku yapıyor",
      "Klima uzaktan kumandaya cevap vermiyor",
      "Dış ünite çalışmıyor veya sürekli duruyor",
      "Gaz kaçağı şüphesi / gaz dolumu ihtiyacı",
    ],
    surec: [
      {
        baslik: "Talep ve randevu",
        aciklama:
          "Montaj, bakım veya arıza talebinizi iletin; size en yakın uygun randevu saatini birlikte belirleyelim.",
      },
      {
        baslik: "Yerinde inceleme",
        aciklama:
          "Teknisyenimiz cihazı ve tesisatı yerinde kontrol eder, yapılması gereken işlemi açıkça anlatır.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama:
          "İnceleme sonrası net fiyat verilir; onay olmadan gaz dolumu, parça değişimi veya montaja başlanmaz.",
      },
      {
        baslik: "Uygulama ve test",
        aciklama:
          "İşlem tamamlandıktan sonra cihaz test edilir, soğutma/ısıtma performansı gözünüzün önünde kontrol edilir.",
      },
    ],
    sss: [
      {
        soru: "Klima gaz dolumu ne sıklıkla gerekir?",
        cevap:
          "Sistemde kaçak yoksa klima gazı azalmaz; sık gaz doldurma ihtiyacı genelde bir kaçağa işaret eder. Önce kaçak kontrolü yapıp sonra dolum öneriyoruz.",
      },
      {
        soru: "Yeni klima montajı ne kadar sürer?",
        cevap:
          "Standart bir split klima montajı, boru hattı uzunluğuna ve bina yapısına bağlı olarak ortalama 2-4 saat sürer.",
      },
      {
        soru: "Klima bakımı yılda kaç kez yapılmalı?",
        cevap:
          "Yoğun kullanılan klimalarda sezon başında (bahar aylarında) yılda bir kez bakım yaptırmanız yeterlidir.",
      },
      {
        soru: "Aynı gün klima arıza servisi mümkün mü?",
        cevap:
          "Evet, İstanbul geneli taleplerde genellikle aynı gün içinde yerinde müdahale sağlıyoruz.",
      },
      {
        soru: "Hangi marka klimalara bakıyorsunuz?",
        cevap:
          "Mitsubishi, Daikin, LG, Samsung, Arçelik, Vestel, Baymak başta olmak üzere yaygın marka ve modellerin montaj, bakım ve onarımını yapıyoruz.",
      },
    ],
  },
  {
    slug: "klima-gaz-dolumu",
    ad: "Klima Gaz Dolumu",
    tekil: "klima gaz dolumu",
    kategori: "klima",
    ikon: "Droplet",
    gorsel: {
      src: "/images/klima-gaz-dolumu.jpg",
      alt: "Manometreli gaz vanası ve kırmızı servis anahtarı",
    },
    kisaOzet: "Kaçak testi ve doğru gaz dolumu",
    ozet:
      "Klima soğutmuyor veya yetersiz soğutuyorsa kaçak kontrolü ve cihaza uygun gaz (R32, R410A vb.) dolumu.",
    aciklama: [
      "Klima kapalı devre bir sistemdir; normal koşullarda gazı azalmaz. Kısa aralıklarla tekrar gaz doldurma ihtiyacı doğuyorsa bu, sistemde bir kaçak olduğunun işaretidir. Bu yüzden dolum öncesi kaçak kontrolü yapmadan doğrudan gaz eklemek geçici bir çözümdür.",
      "Kaçak tespiti sonrası ilgili nokta (bağlantı, valf, boru hattı) onarılır, sistem vakumlanır ve cihazın etiketinde belirtilen tip ve miktarda gaz (R32, R410A, R22 gibi) doldurulur. Yanlış gaz tipi veya eksik/fazla dolum, kompresöre zarar verebilir.",
      "Gaz dolumu sonrası soğutma performansı yerinde test edilir; dış ünitede donma, iç ünitede yetersiz soğutma gibi belirtilerin giderildiğinden emin olunur.",
    ],
    belirtiBasligi: "Gaz Dolumu Gerektiren Belirtiler",
    yayginArizalar: [
      "Klima çalışıyor ama yeterince soğutmuyor",
      "Dış ünite borularında buzlanma/donma var",
      "Soğutma başlarda iyi, zamanla zayıflıyor",
      "Klimadan alışılmadık bir ses geliyor",
      "Kısa süre önce dolum yapıldı, tekrar azaldı",
    ],
    surec: [
      {
        baslik: "Talep ve randevu",
        aciklama: "Belirtileri iletin, size en yakın uygun randevu saatini belirleyelim.",
      },
      {
        baslik: "Kaçak kontrolü",
        aciklama:
          "Teknisyenimiz önce sistemde kaçak olup olmadığını kontrol eder; doğrudan dolum önermeyiz.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama: "Gerekli onarım ve dolum için net fiyat sunulur, onayınızla devam edilir.",
      },
      {
        baslik: "Vakum ve dolum",
        aciklama:
          "Sistem vakumlanır, cihaza uygun tip ve miktarda gaz doldurulur, soğutma performansı test edilir.",
      },
    ],
    sss: [
      {
        soru: "Klimam her yıl gaz mı doldurulmalı?",
        cevap:
          "Hayır. Kaçak yoksa klima gazı azalmaz. Her yıl dolum ihtiyacı doğuyorsa sistemde bir kaçak var demektir; önce onu tespit edip onarıyoruz.",
      },
      {
        soru: "Gaz dolumu ne kadar sürer?",
        cevap:
          "Kaçak kontrolü ve vakum dahil işlem genellikle 1-2 saat içinde tamamlanır.",
      },
      {
        soru: "Yanlış gaz tipi doldurulursa ne olur?",
        cevap:
          "Cihaza uygun olmayan gaz tipi verim kaybına ve kompresörün zarar görmesine yol açabilir; her zaman cihazın etiketinde belirtilen gazı kullanıyoruz.",
      },
      {
        soru: "Aynı gün gaz dolumu yapılabiliyor mu?",
        cevap: "Evet, İstanbul geneli taleplerde genellikle aynı gün içinde yerinde müdahale ediyoruz.",
      },
    ],
  },
  {
    slug: "klima-montaji",
    ad: "Klima Montajı",
    tekil: "klima montajı",
    kategori: "klima",
    ikon: "Wrench",
    gorsel: {
      src: "/images/klima-montaji.jpg",
      alt: "Bina cephesine monte edilmiş klima dış üniteleri",
    },
    kisaOzet: "İç/dış ünite kurulumu, vakumlama",
    ozet:
      "Yeni klima montajı — iç/dış ünite yerleşimi, sıva altı veya sıva üstü boru hattı ve vakumlama dahil eksiksiz kurulum.",
    aciklama: [
      "Klima montajı, cihazın verimini ve ömrünü doğrudan etkileyen bir işlemdir. İç ünitenin hava akışını engellemeyecek, dış ünitenin ise yeterli havalandırmaya sahip bir noktaya yerleştirilmesi gerekir; hatalı yerleşim hem performansı düşürür hem de ileride servis maliyetini artırır.",
      "Boru hattı, binanın yapısına göre sıva üstü kanalla veya yeni yapılarda sıva altına gizlenerek çekilebilir. Bağlantılar tamamlandıktan sonra sistemin mutlaka vakumlanması gerekir; vakumlanmadan devreye alınan klimalarda nem ve hava kalıntısı zamanla gaz kaçağına ve arızaya yol açar.",
      "Montaj sonrası cihaz test edilir, soğutma/ısıtma performansı ve tahliye (drenaj) hattının doğru aktığı kontrol edilir. Garanti kapsamındaki cihazlarda montajın kurallara uygun yapılması, üretici garantisinin geçerli olması için de önemlidir.",
    ],
    belirtiBasligi: "Montaj Öncesi Dikkat Ettiğimiz Noktalar",
    yayginArizalar: [
      "İç ünite için hava akışını engellemeyen doğru konum seçimi",
      "Dış ünite için yeterli havalandırma ve güvenli sabitleme",
      "Boru hattında sıva altı/sıva üstü seçimi ve izolasyon",
      "Montaj sonrası mutlaka vakumlama yapılması",
      "Drenaj (su tahliye) hattının doğru eğimle çekilmesi",
    ],
    surec: [
      {
        baslik: "Talep ve keşif",
        aciklama:
          "Montaj talebinizi iletin; mümkünse yerinde veya fotoğraf üzerinden ön keşif yapılır.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama:
          "Boru hattı uzunluğu ve montaj tipine göre net fiyat sunulur, onayınızla randevu netleşir.",
      },
      {
        baslik: "Kurulum",
        aciklama:
          "İç/dış ünite montajı, boru hattı ve elektrik bağlantısı yapılır, sistem vakumlanır.",
      },
      {
        baslik: "Test ve teslim",
        aciklama:
          "Soğutma/ısıtma performansı ve drenaj test edilir, kullanım hakkında bilgi verilir.",
      },
    ],
    sss: [
      {
        soru: "Klima montajı ne kadar sürer?",
        cevap:
          "Standart bir split klima montajı, boru hattı uzunluğuna ve bina yapısına bağlı olarak ortalama 2-4 saat sürer.",
      },
      {
        soru: "Sıva altı klima tesisatı yapıyor musunuz?",
        cevap:
          "Evet, yeni yapılarda veya tadilat sırasında boru hattını sıva altına alarak gizli montaj yapabiliyoruz.",
      },
      {
        soru: "Kendi aldığım klimayı monte edebilir misiniz?",
        cevap:
          "Evet, marka fark etmeksizin satın aldığınız klimanın montajını yapıyoruz.",
      },
      {
        soru: "Montaj sonrası garanti veriyor musunuz?",
        cevap:
          "Evet, yaptığımız montaj işçiliği garanti kapsamındadır; cihazın kendi üretici garantisi ayrıca geçerliliğini korur.",
      },
    ],
  },
];

// TODO: Backend/CMS hazır olduğunda bu fonksiyonların gövdesi `await fetch(...)`
// veya veritabanı sorgusuna dönüşecek. Sayfalar zaten bunları `await` ile
// çağırıyor, bu yüzden veri kaynağı değişse de çağıran kod değişmeyecek.

export async function getHizmetler(): Promise<Hizmet[]> {
  return hizmetler;
}

export async function getHizmet(slug: string): Promise<Hizmet | undefined> {
  const tumHizmetler = await getHizmetler();
  return tumHizmetler.find((h) => h.slug === slug);
}

export async function getHizmetlerByKategori(kategori: Hizmet["kategori"]): Promise<Hizmet[]> {
  const tumHizmetler = await getHizmetler();
  return tumHizmetler.filter((h) => h.kategori === kategori);
}
