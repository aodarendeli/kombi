export type Konum = {
  slug: string;
  ad: string;
  tip: "sehir" | "ilce";
  oncelik?: boolean; // true ise anasayfa/footer gibi öne çıkan listelerde gösterilir
  giris: string; // konuma özel, benzersiz tanıtım paragrafı
  detay: string; // konuma özel ikinci paragraf (yerel referanslar)
  mahalleler?: string[]; // hizmet verilen alt bölgeler/mahalleler (varsa)
  komsular?: string[]; // sınır komşusu ilçelerin slug'ları — "komşu bölgeler" iç linkleri
  planliServis?: boolean; // merkeze uzak ilçe: aynı gün yerine randevulu/planlı servis
  sss: { soru: string; cevap: string }[]; // konuma özel SSS
};

const konumlar: Konum[] = [
  {
    slug: "istanbul",
    ad: "İstanbul",
    tip: "sehir",
    giris:
      "İstanbul Avrupa Yakası'nın 25 ilçesinin tamamında, Bahçelievler merkezli ekiplerimizle kombi ve klima teknik servis hizmeti veriyoruz.",
    detay:
      "Ekiplerimiz ilçe bazlı çalışır; talebinizi ilettiğinizde size en yakın bölgedeki teknisyen yönlendirilir, böylece randevu saatini kısaltır ve aynı gün servisi mümkün kılarız. Bahçelievler, Bağcılar, Bakırköy ve Küçükçekmece başta olmak üzere merkeze yakın ilçelerde aynı gün; Silivri, Çatalca, Arnavutköy ve Büyükçekmece gibi uzak ilçelerde ise planlı rotalarla randevulu servis veriyoruz.",
    sss: [
      {
        soru: "İstanbul'un hangi ilçelerine servis veriyorsunuz?",
        cevap:
          "Avrupa Yakası'nın 25 ilçesinin tamamına servis veriyoruz. Merkeze yakın ilçelerde genellikle aynı gün, Silivri, Çatalca, Arnavutköy ve Büyükçekmece gibi uzak ilçelerde ise randevulu olarak adresinize geliyoruz. Anadolu Yakası için lütfen telefonla uygunluk teyidi alın.",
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
    komsular: ["esenler", "gungoren", "bahcelievler", "kucukcekmece", "basaksehir"],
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
    komsular: ["bagcilar", "gungoren", "bakirkoy", "kucukcekmece"],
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
    slug: "bakirkoy",
    ad: "Bakırköy",
    tip: "ilce",
    oncelik: true,
    giris:
      "Bakırköy, sahil şeridi ve merkezi konumuyla İstanbul'un köklü yerleşim bölgelerinden biri; hem eski apartmanlarda hem yeni sitelerde kombi ve klima servis talebi karşılıyoruz.",
    detay:
      "Ataköy'ü de kapsayan bu bölgede sahile yakın nemli hava koşulları klima ve dış ünitelerde korozyona yol açabiliyor; bakımlarda bu noktaya özellikle dikkat ediyoruz. Bakırköy merkez, İncirli ve Osmaniye çevresinde düzenli servis talebi alıyoruz.",
    mahalleler: ["Osmaniye", "İncirli", "Kartaltepe", "Yeşilyurt", "Ataköy"],
    komsular: ["zeytinburnu", "bahcelievler", "gungoren", "kucukcekmece"],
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
    komsular: ["avcilar", "basaksehir", "bagcilar", "bahcelievler", "bakirkoy", "esenyurt"],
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
    slug: "esenler",
    ad: "Esenler",
    tip: "ilce",
    giris:
      "Esenler, İstanbul Otogarı'na ev sahipliği yapan, dar sokaklı eski yapı stoku ile yeni kentsel dönüşüm bölgelerinin bir arada bulunduğu yoğun nüfuslu bir ilçe; kombi ve klima servis talebi bina yaşına göre çeşitlilik gösteriyor.",
    detay:
      "Eski yapı stokunda kombi baca ve tesisat sorunları, yeni dönüşüm bölgelerinde ise klima montajı ve garanti sonrası bakım talepleri öne çıkıyor. Bağcılar'a komşu olması nedeniyle bölgeye zaten yoğun çalışan ekiplerimizle hızlı ulaşım sağlıyoruz.",
    mahalleler: ["Fevzi Çakmak", "Kemer", "Menderes", "Namık Kemal", "Tuna"],
    komsular: ["bagcilar", "bayrampasa", "gaziosmanpasa", "sultangazi", "basaksehir", "gungoren"],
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
    komsular: ["bagcilar", "bahcelievler", "bakirkoy", "zeytinburnu", "esenler", "bayrampasa"],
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
    komsular: ["bakirkoy", "gungoren", "fatih", "bayrampasa", "esenler"],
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
    komsular: ["kucukcekmece", "esenyurt", "beylikduzu", "basaksehir"],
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
  {
    slug: "arnavutkoy",
    ad: "Arnavutköy",
    tip: "ilce",
    planliServis: true,
    giris:
      "Arnavutköy, İstanbul Havalimanı'na komşu konumu ve hızla büyüyen yeni konut bölgeleriyle Avrupa Yakası'nın en geniş ilçelerinden biri; müstakil evler, yeni siteler ve Hadımköy çevresindeki sanayi tesisleri bir arada.",
    detay:
      "Müstakil ve villa tipi konutlarda kombi kapasitesinin ev büyüklüğüne uygunluğu ve petek dengesi sık karşılaştığımız konular. Yeni sitelerde klima montajı, Hadımköy ve Taşoluk çevresindeki iş yerlerinde ise ticari klima bakımı talepleri öne çıkıyor. İlçe merkeze uzak olduğu için servisleri planlı rotalarla, randevulu olarak yapıyoruz.",
    mahalleler: ["Arnavutköy Merkez", "Hadımköy", "Taşoluk", "Bolluca", "Boğazköy İstiklal"],
    komsular: ["basaksehir", "esenyurt", "eyupsultan", "buyukcekmece", "catalca"],
    sss: [
      {
        soru: "Arnavutköy'e aynı gün servis geliyor musunuz?",
        cevap:
          "Arnavutköy'e planlı rotalarla, randevulu olarak geliyoruz. Talebinizi bir gün önceden iletmeniz idealdir; acil durumlarda telefonla arayın, o günkü rota uygunsa aynı gün de yönlendirebiliyoruz.",
      },
      {
        soru: "Müstakil evlerde kombi kapasitesi yetersiz kalıyorsa ne yapılmalı?",
        cevap:
          "Önce petek sayısı, ev metrekaresi ve yalıtım durumuna göre ısı ihtiyacını hesaplıyoruz. Sorun çoğu zaman kombide değil, dengesiz petek veya tesisattaki hava/çamurdadır; gerekirse petek temizliği ve balans ayarıyla çözüyoruz.",
      },
    ],
  },
  {
    slug: "basaksehir",
    ad: "Başakşehir",
    tip: "ilce",
    giris:
      "Başakşehir; Bahçeşehir, Kayabaşı ve Başak Konutları gibi büyük planlı yerleşimleriyle İstanbul'un site yaşamının en yoğun olduğu ilçelerinden biri. Kombi ve klima taleplerinin önemli kısmı çok bloklu sitelerden geliyor.",
    detay:
      "Bahçeşehir'deki villa ve bahçeli konutlarda yüksek kapasiteli kombiler ile yerden ısıtma sistemleri, Kayabaşı ve Başak'taki toplu konutlarda ise standart daire tipi kombiler yaygın. Yeni teslim edilen sitelerde garanti sonrası bakım ve klima montajı taleplerini de karşılıyoruz. Küçükçekmece ve Bağcılar'a komşu olduğu için bölgeye hızlı ulaşabiliyoruz.",
    mahalleler: ["Bahçeşehir 1. Kısım", "Bahçeşehir 2. Kısım", "Kayabaşı", "Başak", "Güvercintepe"],
    komsular: ["kucukcekmece", "bagcilar", "esenler", "sultangazi", "eyupsultan", "arnavutkoy", "esenyurt", "avcilar"],
    sss: [
      {
        soru: "Bahçeşehir'de yerden ısıtmalı evlerde kombi bakımı yapıyor musunuz?",
        cevap:
          "Evet. Yerden ısıtmada kombinin yanı sıra kollektör, devir daim pompası ve hat dengesini de kontrol ediyor, gerekirse hatların çamur temizliğini yapıyoruz.",
      },
      {
        soru: "Başakşehir'deki sitelere toplu bakım planlayabiliyor musunuz?",
        cevap:
          "Evet, site yönetimleriyle koordineli olarak blok bazlı periyodik kombi ve klima bakımı planlayabiliyoruz; bu, sakinler için hem zaman hem maliyet avantajı sağlar.",
      },
    ],
  },
  {
    slug: "bayrampasa",
    ad: "Bayrampaşa",
    tip: "ilce",
    giris:
      "Bayrampaşa, metro hattı ve Forum İstanbul çevresiyle hem yoğun konut hem ticari hayatın iç içe olduğu, şehrin merkezine yakın kompakt bir ilçe; apartman dairelerinde kombi, iş yerlerinde klima talepleri sık geliyor.",
    detay:
      "İlçedeki 1980-90'lardan kalma apartman stokunda kombiye sonradan geçilmiş binalar çok; bu yapılarda baca bağlantısı, tesisat basıncı ve eski peteklerdeki tortu en sık arıza sebepleri. Yıldırım, Kocatepe ve Altıntepsi çevresinde düzenli servis veriyoruz; Esenler ve Güngören'e komşu olduğu için ulaşımımız hızlı.",
    mahalleler: ["Yıldırım", "Kocatepe", "Altıntepsi", "Muratpaşa", "Cevatpaşa"],
    komsular: ["esenler", "gaziosmanpasa", "eyupsultan", "fatih", "zeytinburnu", "gungoren"],
    sss: [
      {
        soru: "Bayrampaşa'da eski apartmanlarda kombi neden sürekli basınç düşürüyor?",
        cevap:
          "Eski tesisatlarda küçük sızıntılar, genleşme tankı basıncının düşmesi veya emniyet ventilinin kaçırması en yaygın sebeplerdir. Yerinde tespit edip sorunun kaynağını açıklıyor, onayınızla onarıyoruz.",
      },
      {
        soru: "Bayrampaşa'daki dükkân ve ofislere klima servisi veriyor musunuz?",
        cevap:
          "Evet, bölgedeki mağaza, ofis ve atölyelerin split ve salon tipi klimalarına bakım, gaz dolumu ve arıza servisi veriyoruz.",
      },
    ],
  },
  {
    slug: "besiktas",
    ad: "Beşiktaş",
    tip: "ilce",
    giris:
      "Beşiktaş; Levent ve Gayrettepe'deki iş merkezlerinden Bebek ve Ortaköy'ün tarihi Boğaz dokusuna, Etiler'in konut sitelerine kadar çok farklı yapı tiplerini barındıran bir ilçe. Bu çeşitlilik servis ihtiyacını da çeşitlendiriyor.",
    detay:
      "Levent ve Gayrettepe'deki ofislerde multi split klima bakımı, Etiler ve Levent'teki rezidanslarda kombi ve iç ünite bakımı, Bebek ve Ortaköy'deki eski binalarda ise dar alanlara uygun kombi değişimi ve baca kontrolü sık talep görüyor. Trafik yoğunluğu nedeniyle randevu saatini sizinle netleştirip ona göre yola çıkıyoruz.",
    mahalleler: ["Levent", "Etiler", "Gayrettepe", "Ortaköy", "Bebek"],
    komsular: ["sisli", "sariyer", "beyoglu", "kagithane"],
    sss: [
      {
        soru: "Beşiktaş'ta ofislere mesai dışında klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, iş akışını aksatmamak için ofis ve iş yerlerinde bakımı erken saatlerde veya hafta sonu planlayabiliyoruz.",
      },
      {
        soru: "Boğaz'a yakın eski binalarda kombi değişimi yapılabilir mi?",
        cevap:
          "Evet. Eski binalarda önce baca ve gaz tesisatının yeni cihaza uygunluğunu kontrol ediyor, gerekirse hermetik (yoğuşmalı) modelle uygun bağlantı çözümünü öneriyoruz.",
      },
    ],
  },
  {
    slug: "beylikduzu",
    ad: "Beylikdüzü",
    tip: "ilce",
    giris:
      "Beylikdüzü, 2000'lerden sonra hızla gelişen çok bloklu siteleri ve metrobüs hattının batı ucundaki konumuyla genç ve kalabalık bir ilçe; kombi ve klima talepleri ağırlıklı olarak site dairelerinden geliyor.",
    detay:
      "Yakuplu, Kavaklı ve Adnan Kahveci çevresindeki sitelerde aynı dönemde kurulmuş kombilerin benzer yaşlarda olması, belirli arızaların (eşanjör tıkanması, pompa ve 3 yollu vana sorunları) toplu şekilde ortaya çıkmasına yol açıyor. Sahile yakın kesimlerde klima dış ünitelerinde nem kaynaklı bakım ihtiyacı da öne çıkıyor.",
    mahalleler: ["Yakuplu", "Kavaklı", "Adnan Kahveci", "Cumhuriyet", "Gürpınar"],
    komsular: ["avcilar", "esenyurt", "buyukcekmece"],
    sss: [
      {
        soru: "Beylikdüzü'ndeki sitelere ne kadar sürede geliyorsunuz?",
        cevap:
          "Beylikdüzü'ne düzenli olarak gidiyoruz; talebin yoğunluğuna göre genellikle aynı gün veya ertesi gün içinde randevu veriyoruz. Kesin saati telefonda netleştiriyoruz.",
      },
      {
        soru: "Aynı sitede birçok kombide benzer arıza görülmesi normal mi?",
        cevap:
          "Aynı dönemde kurulmuş ve aynı su/tesisat koşullarında çalışan kombilerde benzer yıpranmalar görülebilir. Bu yüzden sitelerde periyodik bakım, arızaları önlemenin en ekonomik yoludur.",
      },
    ],
  },
  {
    slug: "beyoglu",
    ad: "Beyoğlu",
    tip: "ilce",
    giris:
      "Beyoğlu; Cihangir, Galata ve Kasımpaşa'daki tarihi apartmanlardan Hasköy ve Sütlüce'deki konut bölgelerine uzanan, İstanbul'un en eski yapı dokusuna sahip ilçelerinden biri. Burada servis, binanın yapısını tanımayı gerektiriyor.",
    detay:
      "Yüksek tavanlı, kalın duvarlı tarihi binalarda kombi kapasitesi ve petek yerleşimi ısınmayı doğrudan etkiliyor; dar merdivenli ve asansörsüz yapılarda cihaz taşıma ve montajı da planlama istiyor. Galata ve Taksim çevresindeki otel, kafe ve restoranlarda klima bakımı talepleri de yoğun.",
    mahalleler: ["Cihangir", "Galata", "Kasımpaşa", "Hasköy", "Sütlüce"],
    komsular: ["sisli", "besiktas", "kagithane", "eyupsultan", "fatih"],
    sss: [
      {
        soru: "Tarihi binalarda kombi montajı yapıyor musunuz?",
        cevap:
          "Evet. Montaj öncesi baca, gaz hattı ve cihaz yerini yerinde inceliyor; binanın yapısına ve yönetmeliklere uygun bağlantı çözümüyle montajı tamamlıyoruz.",
      },
      {
        soru: "Beyoğlu'ndaki kafe ve restoranlara klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, işletmelerin çalışma saatlerini aksatmayacak şekilde, açılış öncesi saatlerde de bakım planlayabiliyoruz.",
      },
    ],
  },
  {
    slug: "buyukcekmece",
    ad: "Büyükçekmece",
    tip: "ilce",
    planliServis: true,
    giris:
      "Büyükçekmece, Marmara kıyısındaki yazlık siteleri, Alkent 2000 ve Mimaroba gibi villa bölgeleri ile yıl boyu yaşanan konutları bir arada barındıran bir sahil ilçesi; servis ihtiyacı mevsime göre belirgin şekilde değişiyor.",
    detay:
      "Yazlık konutlarda kış boyunca kapalı kalan kombilerin sezon açılışında devreye alınması, donma riskine karşı tesisat kontrolü ve yaz başında klima bakımı en sık talepler. Villalarda yüksek kapasiteli kombi ve çoklu klima sistemleriyle çalışıyoruz. İlçeye planlı rotalarla, randevulu olarak geliyoruz.",
    mahalleler: ["Mimaroba", "Alkent 2000", "Kumburgaz", "Celaliye", "Pınartepe"],
    komsular: ["beylikduzu", "esenyurt", "arnavutkoy", "catalca", "silivri"],
    sss: [
      {
        soru: "Kışın kapalı kalan yazlıkta kombiyi nasıl hazırlamalıyım?",
        cevap:
          "Uzun süre kullanılmayacak evlerde kombiyi donma koruma modunda bırakmanızı veya tesisatın suyunu boşalttırmanızı öneririz. Sezon başında ise sızdırmazlık, basınç ve baca kontrolüyle cihazı güvenle yeniden devreye alıyoruz.",
      },
      {
        soru: "Büyükçekmece'ye ne zaman servis geliyorsunuz?",
        cevap:
          "Büyükçekmece'ye haftanın belirli günlerinde planlı rotalarla gidiyoruz; talebinizi ilettiğinizde size en yakın uygun günü ve saati bildiriyoruz.",
      },
    ],
  },
  {
    slug: "catalca",
    ad: "Çatalca",
    tip: "ilce",
    planliServis: true,
    giris:
      "Çatalca, Avrupa Yakası'nın kırsal yüzü: geniş arazileri, köy yerleşimleri ve müstakil evleriyle şehrin yoğunluğundan uzak bir ilçe. Burada kombi ve klima servisi, mesafeye göre önceden planlanarak yapılıyor.",
    detay:
      "Müstakil ve bahçeli evlerde kombilerin yanı sıra doğalgaz olmayan bölgelerde klima ile ısınma da yaygın; bu yüzden ısı pompası çalışan klimalarda kış öncesi bakım önem taşıyor. Ferhatpaşa ve Kaleiçi gibi merkez mahallelerde ve çevre köylerde randevulu servis veriyoruz.",
    mahalleler: ["Ferhatpaşa", "Kaleiçi", "Çiftlikköy", "İzzettin", "Muratbey Merkez"],
    komsular: ["buyukcekmece", "silivri", "arnavutkoy"],
    sss: [
      {
        soru: "Çatalca köylerine servis geliyor musunuz?",
        cevap:
          "Evet, Çatalca merkez ve çevre köylere randevulu olarak geliyoruz. Mesafe nedeniyle talebinizi birkaç gün önceden iletmenizi öneririz; size uygun günü birlikte belirliyoruz.",
      },
      {
        soru: "Doğalgaz olmayan evde klimayla ısınırken nelere dikkat etmeli?",
        cevap:
          "Isıtma modunda çalışan klimalarda filtre temizliği ve dış ünite kontrolü verimi doğrudan etkiler. Kış başlamadan yapılan bakım, hem ısınma performansını artırır hem elektrik tüketimini düşürür.",
      },
    ],
  },
  {
    slug: "esenyurt",
    ad: "Esenyurt",
    tip: "ilce",
    giris:
      "Esenyurt, Türkiye'nin en kalabalık ilçelerinden biri; son yirmi yılda yükselen yüksek katlı siteleriyle kombi ve klima servis talebinin en yoğun geldiği bölgelerden biri.",
    detay:
      "Saadetdere, Mehterçeşme ve Yeşilkent çevresindeki yeni sitelerde ekonomik segment kombilerde pompa, kart ve sensör arızaları; ilk sahiplerinin taşındığı dairelerde ise uzun süre bakımsız kalmış kombiler sık karşımıza çıkıyor. Avcılar ve Beylikdüzü'ne komşu olduğundan bölgeye düzenli olarak gidiyoruz.",
    mahalleler: ["Saadetdere", "Mehterçeşme", "Yeşilkent", "Akçaburgaz", "Pınar"],
    komsular: ["avcilar", "beylikduzu", "buyukcekmece", "arnavutkoy", "basaksehir", "kucukcekmece"],
    sss: [
      {
        soru: "Esenyurt'ta yeni taşındığım dairede kombi bakımı gerekir mi?",
        cevap:
          "Kombinin en son ne zaman bakım gördüğünü bilmiyorsanız evet. Bakımda yanma ayarı, baca sızdırmazlığı ve eşanjör temizliği kontrol edilir; bu hem güvenlik hem fatura açısından önemlidir.",
      },
      {
        soru: "Esenyurt'a ne kadar sürede ulaşıyorsunuz?",
        cevap:
          "Bölgeye düzenli gittiğimiz için genellikle aynı gün veya ertesi gün içinde randevu verebiliyoruz; kesin saati telefonda netleştiriyoruz.",
      },
    ],
  },
  {
    slug: "eyupsultan",
    ad: "Eyüpsultan",
    tip: "ilce",
    giris:
      "Eyüpsultan, Haliç kıyısındaki tarihi merkezinden Göktürk ve Kemerburgaz'ın orman içindeki villa sitelerine kadar uzanan geniş bir ilçe; yapı tipleri arasındaki fark servis ihtiyacını da belirliyor.",
    detay:
      "Göktürk ve Kemerburgaz'daki villalarda yüksek kapasiteli kombi, yerden ısıtma ve çoklu klima sistemleri; Alibeyköy, Rami ve Eyüp merkezdeki apartmanlarda ise standart kombi bakım ve arıza talepleri ağırlıkta. Ormana yakın, nemli ve serin bölgelerde ısıtma sezonunun daha uzun sürdüğünü de hesaba katıyoruz.",
    mahalleler: ["Alibeyköy", "Göktürk", "Kemerburgaz", "Rami Cuma", "Defterdar"],
    komsular: ["gaziosmanpasa", "sultangazi", "bayrampasa", "fatih", "beyoglu", "kagithane", "sariyer", "arnavutkoy", "basaksehir"],
    sss: [
      {
        soru: "Göktürk'teki villalarda birden fazla kombi veya kazan servisi veriyor musunuz?",
        cevap:
          "Evet, kaskad (birden fazla kombili) sistemlerin, yerden ısıtma hatlarının ve çoklu klima sistemlerinin bakım ve arıza servisini yapıyoruz.",
      },
      {
        soru: "Alibeyköy ve Eyüp merkeze aynı gün servis mümkün mü?",
        cevap:
          "Evet, ilçenin merkeze yakın bölgelerinde uygun randevu saatinde genellikle aynı gün hizmet veriyoruz.",
      },
    ],
  },
  {
    slug: "fatih",
    ad: "Fatih",
    tip: "ilce",
    giris:
      "Fatih, tarihi yarımadanın tamamını kapsayan, dar sokakları, eski apartmanları, otelleri ve esnafıyla İstanbul'un kalbi; kombi ve klima servisi burada hem konutlara hem yoğun ticari işletmelere yönelik.",
    detay:
      "Sultanahmet ve Aksaray çevresindeki otel ve pansiyonlarda klima bakımı ve gaz dolumu, Kocamustafapaşa, Şehremini ve Balat'taki eski binalarda ise kombi baca kontrolü ve tesisat kaynaklı basınç sorunları sık talep görüyor. Park ve ulaşım güçlüğü olan sokaklarda randevu saatini buna göre planlıyoruz.",
    mahalleler: ["Aksaray", "Kocamustafapaşa", "Şehremini", "Balat", "Karagümrük"],
    komsular: ["zeytinburnu", "bayrampasa", "eyupsultan", "beyoglu"],
    sss: [
      {
        soru: "Fatih'teki otel ve pansiyonlara toplu klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, oda sayısına göre bakımı birkaç güne yayarak işletmenin doluluğunu etkilemeden planlayabiliyoruz.",
      },
      {
        soru: "Eski binada kombinin bacası güvenli mi, nasıl anlarım?",
        cevap:
          "Baca çekişi, bağlantı sızdırmazlığı ve yanma gazı ölçümünü bakım sırasında kontrol ediyoruz. Kombi sık kapanıyor veya ortamda koku hissediyorsanız cihazı kullanmayı bırakıp bizi arayın.",
      },
    ],
  },
  {
    slug: "gaziosmanpasa",
    ad: "Gaziosmanpaşa",
    tip: "ilce",
    giris:
      "Gaziosmanpaşa, yoğun apartman dokusu ve kentsel dönüşümle yenilenen mahalleleriyle hareketli bir ilçe; eski ve yeni binaların bir arada olması kombi ve klima taleplerini de çeşitlendiriyor.",
    detay:
      "Karadeniz, Karlıtepe ve Sarıgöl çevresindeki dönüşüm projelerinde yeni dairelere klima montajı ve kombi devreye alma, eski binalarda ise petek tıkanıklığı ve basınç kaybı gibi tesisat kaynaklı sorunlar öne çıkıyor. Bayrampaşa ve Esenler'e komşu olduğu için bölgeye hızlı ulaşıyoruz.",
    mahalleler: ["Karadeniz", "Karlıtepe", "Sarıgöl", "Yıldıztabya", "Karayolları"],
    komsular: ["eyupsultan", "sultangazi", "esenler", "bayrampasa"],
    sss: [
      {
        soru: "Kentsel dönüşümle yeni taşındığım dairede klima montajı yapıyor musunuz?",
        cevap:
          "Evet, iç ve dış ünite yerini birlikte belirleyip boru hattını ve vakumlamayı kurallara uygun yaparak montajı tamamlıyoruz.",
      },
      {
        soru: "Gaziosmanpaşa'ya aynı gün servis geliyor musunuz?",
        cevap:
          "Evet, bölgeye yakın çalıştığımız için uygun randevu saatinde genellikle aynı gün içinde adresinize ulaşıyoruz.",
      },
    ],
  },
  {
    slug: "kagithane",
    ad: "Kağıthane",
    tip: "ilce",
    giris:
      "Kağıthane, eski gecekondu dokusunun yerini hızla rezidans ve ofis projelerine bıraktığı, Şişli ve Beşiktaş'ın iş merkezlerine komşu dönüşüm halindeki bir ilçe.",
    detay:
      "Çağlayan ve Gültepe çevresindeki yeni rezidanslarda merkezi sistem ile bireysel kombi bakımı ve iç ünite klima servisleri; Talatpaşa, Hamidiye ve Çeliktepe'deki apartmanlarda ise klasik kombi arıza ve bakım talepleri ağırlıkta. Ofis projelerinde multi split klima bakımı da yapıyoruz.",
    mahalleler: ["Çağlayan", "Gültepe", "Talatpaşa", "Hamidiye", "Çeliktepe"],
    komsular: ["sisli", "beyoglu", "besiktas", "sariyer", "eyupsultan"],
    sss: [
      {
        soru: "Rezidanslarda kombi ve klima servisi için yönetim izni gerekiyor mu?",
        cevap:
          "Birçok rezidansta teknik ekip girişi yönetimin bilgisi dahilinde yapılır. Randevu öncesi gerekli bilgileri sizinle paylaşıyor, girişi yönetimle uyumlu şekilde planlıyoruz.",
      },
      {
        soru: "Kağıthane'deki ofislere klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, ofis ve iş yerlerinde split, kaset ve multi klima sistemlerinin periyodik bakımını ve arıza servisini yapıyoruz.",
      },
    ],
  },
  {
    slug: "sariyer",
    ad: "Sarıyer",
    tip: "ilce",
    giris:
      "Sarıyer, Boğaz kıyısındaki İstinye, Emirgan ve Tarabya'dan Maslak'ın iş merkezlerine ve Zekeriyaköy'ün orman içi villalarına uzanan geniş bir ilçe; servis ihtiyacı bölgeden bölgeye çok farklı.",
    detay:
      "Maslak'taki plaza ve ofislerde klima bakımı, Zekeriyaköy ve Bahçeköy'deki villalarda yüksek kapasiteli kombi ve yerden ısıtma sistemleri, Boğaz kıyısındaki eski yapılarda ise neme bağlı korozyon ve baca kontrolleri öne çıkıyor. İlçenin kuzey kesimlerine ulaşım süresini hesaba katarak randevu saatini sizinle birlikte belirliyoruz.",
    mahalleler: ["Maslak", "İstinye", "Tarabya", "Emirgan", "Zekeriyaköy"],
    komsular: ["besiktas", "sisli", "kagithane", "eyupsultan"],
    sss: [
      {
        soru: "Zekeriyaköy'deki villalara servis geliyor musunuz?",
        cevap:
          "Evet. Ulaşım süresi nedeniyle randevuyu önceden planlamanızı öneririz; villalardaki yerden ısıtma ve çoklu klima sistemlerine de servis veriyoruz.",
      },
      {
        soru: "Boğaz'a yakın evlerde klima dış ünitesi neden çabuk yıpranıyor?",
        cevap:
          "Deniz havasındaki nem ve tuz, dış ünitenin kanatlarında ve bağlantılarında korozyonu hızlandırır. Bu bölgelerde yıllık bakım ve dış ünite temizliği cihaz ömrünü belirgin şekilde uzatır.",
      },
    ],
  },
  {
    slug: "silivri",
    ad: "Silivri",
    tip: "ilce",
    planliServis: true,
    giris:
      "Silivri, Avrupa Yakası'nın en batısındaki sahil ilçesi; Selimpaşa ve Gümüşyaka'nın yazlık siteleri ile ilçe merkezindeki yıl boyu yaşanan konutlar bir arada. Mesafe nedeniyle servisler planlı olarak yapılıyor.",
    detay:
      "Yazlık sitelerde sezon başında kombi devreye alma ve klima bakımı, sezon sonunda ise kışa hazırlık (donma koruması, tesisat kontrolü) en sık talepler. Silivri merkez ve Mimar Sinan çevresindeki konutlarda yıl boyu kombi bakım ve arıza servisi veriyoruz; ilçeye haftanın belirli günlerinde planlı rotalarla gidiyoruz.",
    mahalleler: ["Selimpaşa", "Gümüşyaka", "Mimar Sinan", "Alibey", "Piri Mehmet Paşa"],
    komsular: ["buyukcekmece", "catalca"],
    sss: [
      {
        soru: "Silivri'ye ne zaman servis geliyorsunuz?",
        cevap:
          "Silivri'ye haftanın belirli günlerinde planlı rotalarla gidiyoruz. Talebinizi ilettiğinizde size en yakın uygun günü bildiriyoruz; acil durumlar için telefonla uygunluk sorabilirsiniz.",
      },
      {
        soru: "Yazlığımdaki kombiyi sezon sonunda nasıl kapatmalıyım?",
        cevap:
          "Ev kış boyunca boş kalacaksa ya kombiyi donma korumasında çalışır bırakmanızı ya da tesisatın suyunu boşalttırmanızı öneririz. Bu işlemi sezon sonu bakımla birlikte yapabiliyoruz.",
      },
    ],
  },
  {
    slug: "sultangazi",
    ad: "Sultangazi",
    tip: "ilce",
    giris:
      "Sultangazi, Gazi, Cebeci ve Habipler gibi kalabalık mahalleleriyle yoğun nüfuslu bir yerleşim ilçesi; apartman dairelerinden gelen kombi bakım ve arıza talepleri burada servis ihtiyacının büyük bölümünü oluşturuyor.",
    detay:
      "Bölgede sonradan doğalgaza geçmiş binalarda tesisat ve petek kaynaklı ısınma sorunları, yeni yapılarda ise klima montajı talepleri öne çıkıyor. Kış aylarında ısınma şikâyetlerinin önemli kısmı petek tıkanıklığından kaynaklandığı için petek temizliğini sıkça öneriyoruz.",
    mahalleler: ["Gazi", "Cebeci", "Habipler", "Uğur Mumcu", "Sultançiftliği"],
    komsular: ["gaziosmanpasa", "eyupsultan", "esenler", "basaksehir"],
    sss: [
      {
        soru: "Peteklerin bir kısmı ısınmıyor, kombi mi arızalı?",
        cevap:
          "Çoğu zaman sorun kombide değil peteklerde biriken çamur veya havadadır. Yerinde kontrol edip gerekirse petek temizliği ve hava alma işlemiyle ısınmayı dengeliyoruz.",
      },
      {
        soru: "Sultangazi'ye aynı gün servis geliyor musunuz?",
        cevap:
          "Evet, Esenler ve Gaziosmanpaşa üzerinden bölgeye kolayca ulaştığımız için uygun randevu saatinde genellikle aynı gün hizmet veriyoruz.",
      },
    ],
  },
  {
    slug: "sisli",
    ad: "Şişli",
    tip: "ilce",
    giris:
      "Şişli; Mecidiyeköy ve Esentepe'nin iş merkezleri, Teşvikiye ve Fulya'nın köklü apartmanları ve Feriköy'ün yoğun konut dokusuyla şehrin en hareketli ilçelerinden biri.",
    detay:
      "Mecidiyeköy ve Esentepe'deki ofislerde klima bakımı ve gaz dolumu, Teşvikiye ve Fulya'daki eski apartmanlarda ise yüksek tavanlı dairelerin ısınma sorunları, kombi kapasite uyumu ve baca kontrolleri sık talep görüyor. Trafik nedeniyle randevu saatini sizinle netleştirip buna göre planlıyoruz.",
    mahalleler: ["Mecidiyeköy", "Esentepe", "Teşvikiye", "Fulya", "Feriköy"],
    komsular: ["besiktas", "beyoglu", "kagithane", "sariyer"],
    sss: [
      {
        soru: "Yüksek tavanlı eski dairem ısınmıyor, kombi küçük mü?",
        cevap:
          "Olabilir, ama önce petek sayısı ve yerleşimi, yalıtım ve tesisat durumu incelenmeli. Yerinde ısı ihtiyacını değerlendirip kombi değişimi mi yoksa tesisat iyileştirmesi mi gerektiğini açıkça söylüyoruz.",
      },
      {
        soru: "Şişli'deki ofisimize periyodik klima bakımı yapıyor musunuz?",
        cevap:
          "Evet, ofisler için yıllık veya sezonluk bakım planı oluşturup filtre, drenaj ve gaz basıncı kontrollerini düzenli olarak yapıyoruz.",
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


/** Avrupa Yakası ilçeleri, Türkçe alfabetik sırada (mahalle ve şehir kayıtları hariç). */
export async function getIlceler(): Promise<Konum[]> {
  const tumKonumlar = await getKonumlar();
  return tumKonumlar
    .filter((k) => k.tip === "ilce")
    .sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
}

/** Bir konumun komşu ilçeleri (veride tanımlı gerçek komşular); şehir ise tüm ilçeler. */
export async function getKomsuKonumlar(konum: Konum): Promise<Konum[]> {
  if (konum.tip === "sehir") return getIlceler();
  const tumKonumlar = await getKonumlar();
  const bySlug = new Map(tumKonumlar.map((k) => [k.slug, k]));
  return (konum.komsular ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((k): k is Konum => k !== undefined && k.slug !== konum.slug);
}
