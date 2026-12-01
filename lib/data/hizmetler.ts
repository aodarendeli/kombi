export type Hizmet = {
  slug: string;
  ad: string;
  tekil: string; // "kombi servisi" gibi küçük harfli kullanım için
  kategori: "kombi" | "klima";
  // Doluysa bu bir alt hizmettir (örn. gaz dolumu → klima-servisi): kendi sayfası
  // ve yerel landing'leri olur ama menü/anasayfa/footer'da ayrı başlık olarak çıkmaz.
  ustHizmet?: string;
  ikon: "Flame" | "Snowflake" | "Sparkles" | "Droplet" | "Wrench" | "ShieldCheck" | "Drill";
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
    kisaOzet: "Bakım, arıza onarımı ve montaj",
    ozet:
      "Kombi bakımı, arıza onarımı ve montajı — tüm marka kombilerde aynı gün teknik servis.",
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
    slug: "kombi-bakimi",
    ad: "Kombi Bakımı",
    tekil: "kombi bakımı",
    kategori: "kombi",
    ustHizmet: "kombi-servisi",
    ikon: "ShieldCheck",
    gorsel: {
      src: "/images/kombi-bakim-teknik-servis.jpg",
      alt: "Eldivenli teknisyenin kapağı açılmış kombide sirkülasyon pompasını kontrol etmesi",
    },
    kisaOzet: "Yıllık periyodik bakım ve kontrol",
    ozet:
      "Yıllık periyodik kombi bakımı — yanma ayarı, eşanjör ve filtre temizliği, basınç ve güvenlik kontrolleri.",
    aciklama: [
      "Kombi bakımı, cihaz arızalanmadan önce yapılan koruyucu bir işlemdir. Bir yıl boyunca çalışan kombide brülör ve eşanjör yüzeyinde kurum ve kireç birikir, filtreler tıkanır, genleşme tankının ön basıncı düşer. Bunlar ilk etapta fark edilmez; ama verimi düşürür, gaz tüketimini artırır ve kışın ortasında beklenmedik arızalara zemin hazırlar.",
      "Periyodik bakımda brülör ve yanma odası temizlenir, eşanjör kontrol edilir, su ve gaz filtreleri temizlenir. Gaz basıncı ile yanma ayarı ölçülerek cihaz değerlerine getirilir, genleşme tankı basıncı ve emniyet ventili kontrol edilir. Bacalı kombilerde baca çekişi, hermetik kombilerde ise atık gaz bağlantısı ayrıca kontrol edilir.",
      "Bakımı ısınma sezonu başlamadan, yani eylül–ekim aylarında yaptırmanızı öneriyoruz. Bu dönemde randevu bulmak kolaydır ve olası bir sorun soğuklar başlamadan çözülür. Bakım sırasında değişmesi gereken bir parça görülürse önce size bilgi verilir; onayınız olmadan değişim yapılmaz.",
    ],
    belirtiBasligi: "Bakım Kapsamında Kontrol Edilenler",
    yayginArizalar: [
      "Brülör ve yanma odası temizliği",
      "Eşanjör kontrolü ve gerekirse temizliği",
      "Su ve gaz filtrelerinin temizliği",
      "Gaz basıncı ve yanma ayarının ölçülmesi",
      "Genleşme tankı ön basıncı ve emniyet ventili kontrolü",
      "Baca / atık gaz bağlantısının güvenlik kontrolü",
    ],
    surec: [
      {
        baslik: "Randevu",
        aciklama:
          "Size uygun gün ve saati belirleyelim; bakım genellikle sezon öncesi planlı randevuyla yapılır.",
      },
      {
        baslik: "Ön kontrol",
        aciklama:
          "Teknisyenimiz kombiyi çalışır durumda dinler, arıza geçmişini ve kullanım şikâyetlerinizi not alır.",
      },
      {
        baslik: "Temizlik ve ayar",
        aciklama:
          "Brülör, eşanjör ve filtreler temizlenir; gaz basıncı, yanma ve tank basıncı cihaz değerlerine ayarlanır.",
      },
      {
        baslik: "Test ve rapor",
        aciklama:
          "Kombi ısıtma ve sıcak su modlarında test edilir, yapılan işlemler ve dikkat edilmesi gerekenler size aktarılır.",
      },
    ],
    sss: [
      {
        soru: "Kombi bakımı ne zaman yaptırılmalı?",
        cevap:
          "Yılda bir kez, ısınma sezonu başlamadan önce (eylül–ekim) yaptırılması önerilir. Kombiniz yoğun kullanılıyorsa veya eski bir modelse sezon ortasında ek kontrol de faydalı olabilir.",
      },
      {
        soru: "Kombi bakımı ne kadar sürer?",
        cevap:
          "Standart bir periyodik bakım, cihazın durumuna göre yaklaşık 45 dakika ile 1,5 saat arasında tamamlanır.",
      },
      {
        soru: "Bakım yaptırmazsam ne olur?",
        cevap:
          "Kombi çalışmaya devam eder ancak zamanla verimi düşer, gaz tüketimi artar ve arıza riski yükselir. Bakımsız cihazlarda yanma ayarının bozulması güvenlik açısından da risk oluşturur.",
      },
      {
        soru: "Bakım petek temizliğini de kapsıyor mu?",
        cevap:
          "Hayır, kombi bakımı cihazın kendisiyle ilgilidir. Petek ve tesisat içindeki tortu için ayrı bir petek temizliği işlemi yapılır; ikisini aynı randevuda birlikte yaptırabilirsiniz.",
      },
    ],
  },
  {
    slug: "kombi-ariza-onarimi",
    ad: "Kombi Arıza Onarımı",
    tekil: "kombi arıza onarımı",
    kategori: "kombi",
    ustHizmet: "kombi-servisi",
    ikon: "Wrench",
    gorsel: {
      src: "/images/teknisyen-atolye.jpg",
      alt: "Atölyede pompa bağlantısını onaran teknisyen",
    },
    kisaOzet: "Arıza tespiti, kod çözümü ve tamir",
    ozet:
      "Isıtmayan, sıcak su vermeyen veya arıza kodu gösteren kombilerde yerinde arıza tespiti ve onarım.",
    aciklama: [
      "Kombi arızaları genellikle en ihtiyaç duyulduğu anda, soğuk bir sabah ya da duş sırasında ortaya çıkar. Ekranda beliren bir arıza kodu, düşen basınç, ateşlemeyen brülör veya hiç ısınmayan petekler; her birinin arkasında farklı bir neden olabilir. Doğru onarımın ilk adımı arızanın gerçek kaynağını bulmaktır.",
      "Teknisyenimiz adresinizde kombiyi test ederek arıza kodunu ve belirtileri değerlendirir; ateşleme elektrodu, iyonizasyon, sirkülasyon pompası, üç yollu vana, basınç sensörü, fan ve elektronik kart gibi parçaları tek tek kontrol eder. Arıza tespiti ücretsizdir ve onarım öncesinde size net fiyat bildirilir.",
      "Onarımın büyük kısmı yerinde, aynı ziyarette tamamlanır. Değişmesi gereken parçalar için cihazınıza uygun yedek parça kullanılır; yapılan işçilik ve takılan parçalar garanti kapsamındadır. Kombi onarılmaya değmeyecek durumdaysa bunu açıkça söyler, değişim seçeneklerini birlikte değerlendiririz.",
    ],
    yayginArizalar: [
      "Kombi arıza kodu veriyor (E01, F28, F1 vb.)",
      "Kombi ateşlemiyor veya alev sönüyor",
      "Basınç sürekli düşüyor ya da çok yükseliyor",
      "Petekler ısınmıyor, sıcak su geliyor",
      "Sıcak su geliyor ama ılık kalıyor",
      "Kombiden su damlıyor veya ses geliyor",
    ],
    surec: [
      {
        baslik: "Arıza bildirimi",
        aciklama:
          "Ekrandaki arıza kodunu ve belirtileri telefonda paylaşın; teknisyen ihtimal dahilindeki parçalarla gelir.",
      },
      {
        baslik: "Ücretsiz tespit",
        aciklama:
          "Kombi yerinde test edilir, arızanın kaynağı ölçümle belirlenir ve size anlaşılır şekilde açıklanır.",
      },
      {
        baslik: "Fiyat onayı",
        aciklama:
          "Onarım ve parça için net fiyat sunulur; onayınız olmadan hiçbir işlem yapılmaz.",
      },
      {
        baslik: "Onarım ve garanti",
        aciklama:
          "Arıza giderilir, kombi tüm modlarda test edilir; işçilik ve parçalar garanti kapsamına alınır.",
      },
    ],
    sss: [
      {
        soru: "Kombi arıza kodu ne anlama geliyor?",
        cevap:
          "Her markanın kendi kod sistemi vardır; aynı kod farklı markalarda farklı arızayı gösterebilir. Kodu ve kombinizin markasını telefonda iletirseniz olası nedeni önceden söyleyebilir, gerekli parçayla gelebiliriz.",
      },
      {
        soru: "Kombi arızası için aynı gün geliyor musunuz?",
        cevap:
          "Evet, hizmet bölgelerimizin çoğunda arıza bildirimlerine genellikle aynı gün içinde ulaşıyoruz. Kesin saati yoğunluğa göre telefonda netleştiriyoruz.",
      },
      {
        soru: "Kombinin basıncı sürekli düşüyor, ne yapmalıyım?",
        cevap:
          "Basıncı doldurma musluğundan 1,5 bar civarına getirebilirsiniz; ancak kısa sürede tekrar düşüyorsa tesisatta, emniyet ventilinde ya da genleşme tankında sorun vardır ve kontrol edilmesi gerekir.",
      },
      {
        soru: "Onarım mı yoksa yeni kombi mi daha mantıklı?",
        cevap:
          "Bunu cihazın yaşı, arızanın türü ve parça maliyetine göre birlikte değerlendiriyoruz. Onarım ekonomik değilse bunu açıkça belirtiriz; karar her zaman sizindir.",
      },
    ],
  },
  {
    slug: "kombi-montaji",
    ad: "Kombi Montajı",
    tekil: "kombi montajı",
    kategori: "kombi",
    ustHizmet: "kombi-servisi",
    ikon: "Drill",
    gorsel: {
      src: "/images/kazan-dairesi-tesisat.jpg",
      alt: "Vanalı ve manometreli ısıtma tesisatı boru bağlantıları",
    },
    kisaOzet: "Yeni kombi kurulumu ve değişimi",
    ozet:
      "Yeni kombi montajı ve eski kombi değişimi — bağlantılar, baca, ilk çalıştırma ve test dahil eksiksiz kurulum.",
    aciklama: [
      "Kombi montajı yalnızca cihazı duvara asmaktan ibaret değildir. Gaz, su ve ısıtma hatlarının doğru bağlanması, baca veya hermetik atık gaz bağlantısının kurallara uygun yapılması ve cihazın ilk çalıştırmada doğru ayarlanması gerekir. Hatalı montaj; verim kaybına, su kaçaklarına ve en önemlisi güvenlik risklerine yol açar.",
      "Eski kombinin değişiminde mevcut cihaz sökülür, tesisat bağlantıları yeni kombiye uyarlanır; gerekiyorsa tesisat temizlenerek yeni cihazın eski tortudan etkilenmesi önlenir. Evinizin büyüklüğüne ve kullanımınıza göre uygun kapasite ve tipte (yoğuşmalı, hermetik) kombi seçimi konusunda da yol gösteriyoruz.",
      "Kombi değişimi ve yeni montajlar, doğalgaz dağıtım şirketinin (İstanbul'da İGDAŞ) proje ve gaz açma onay sürecine tabidir. Keşif sırasında evinizin durumunda hangi adımların gerektiğini net olarak anlatıyor, montaj sonrası cihazı tüm modlarda test ederek kullanımını size gösteriyoruz.",
    ],
    belirtiBasligi: "Kombi Değişimi Gerektiren Durumlar",
    yayginArizalar: [
      "Kombi 12–15 yaşını geçti, sık arıza yapıyor",
      "Onarım maliyeti yeni cihaza yaklaşıyor",
      "Gaz faturası yüksek, verimli bir kombiye geçmek istiyorsunuz",
      "Bacalı kombiden hermetik/yoğuşmalı kombiye geçiş",
      "Yeni taşındığınız veya tadilat yaptığınız evde kurulum",
    ],
    surec: [
      {
        baslik: "Keşif",
        aciklama:
          "Adresinizde mevcut tesisat, baca durumu ve ihtiyaç duyulan kapasite incelenir.",
      },
      {
        baslik: "Teklif ve onay",
        aciklama:
          "Cihaz, montaj malzemesi ve işçilik için net teklif sunulur; gerekli onay süreci size anlatılır.",
      },
      {
        baslik: "Montaj",
        aciklama:
          "Eski cihaz sökülür, yeni kombi gaz, su ve ısıtma hatlarına bağlanır, atık gaz bağlantısı yapılır.",
      },
      {
        baslik: "İlk çalıştırma ve test",
        aciklama:
          "Kombi ayarlanır, ısıtma ve sıcak su modlarında test edilir, kullanımı size gösterilir.",
      },
    ],
    sss: [
      {
        soru: "Kombi montajı ne kadar sürer?",
        cevap:
          "Mevcut tesisata kombi değişimi çoğunlukla yarım gün ile bir gün arasında tamamlanır. Yeni tesisat veya baca değişikliği gereken durumlarda süre keşif sonrası netleşir.",
      },
      {
        soru: "Kombi değişimi için onay gerekiyor mu?",
        cevap:
          "Evet, kombi değişimi ve yeni montajlar doğalgaz dağıtım şirketinin proje ve gaz açma onayına tabidir. Keşifte evinizin durumu için hangi adımların gerektiğini açıkça anlatıyoruz.",
      },
      {
        soru: "Kombimi kendim alsam montajını yapar mısınız?",
        cevap:
          "Evet, satın aldığınız kombinin montajını yapabiliriz. Uygun kapasite ve tip seçimi için almadan önce bize danışmanızı öneririz.",
      },
      {
        soru: "Yoğuşmalı kombi gerçekten tasarruf sağlar mı?",
        cevap:
          "Yoğuşmalı kombiler atık gazdaki ısıyı geri kazandıkları için eski tip kombilere göre daha verimlidir; tasarruf miktarı evin yalıtımına ve kullanım alışkanlığına göre değişir.",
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
    kisaOzet: "Bakım, onarım, gaz dolumu ve montaj",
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
    ustHizmet: "klima-servisi",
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
    ustHizmet: "klima-servisi",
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

/** Menü, anasayfa ve footer'da başlık olarak gösterilen hizmetler (alt hizmetler hariç). */
export async function getAnaHizmetler(): Promise<Hizmet[]> {
  const tumHizmetler = await getHizmetler();
  return tumHizmetler.filter((h) => !h.ustHizmet);
}
