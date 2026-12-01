// Blog yazıları ve kategorileri — tek kaynak. Sayfalar, sitemap, anasayfa
// carousel'i ve hizmet sayfalarındaki "ilgili yazılar" buradan beslenir.
// TODO: Backend/CMS hazır olduğunda getter gövdeleri fetch/DB sorgusuna dönüşecek.
//
// Metin içinde iç link: [bağlantı metni](/yol) · kalın: **metin**

export type BlogBlok =
  | { tip: "p"; metin: string }
  | { tip: "h2"; metin: string }
  | { tip: "h3"; metin: string }
  | { tip: "liste"; maddeler: string[]; sirali?: boolean }
  | { tip: "not"; metin: string; ton?: "bilgi" | "uyari" };

export type BlogKategori = {
  slug: string;
  ad: string;
  aciklama: string; // kategori sayfası meta description + giriş metni
};

export type BlogYazi = {
  slug: string;
  baslik: string; // H1
  seoBaslik?: string; // <title> için kısa sürüm (başlık 60 karakteri aşıyorsa)
  ozet: string; // meta description + kart metni (≤160 karakter)
  kategori: BlogKategori["slug"];
  yayinTarihi: string; // ISO (YYYY-MM-DD)
  guncellemeTarihi?: string;
  gorsel: { src: string; alt: string };
  ilgiliHizmetler: string[]; // hizmet slug'ları — CTA ve iç link
  icerik: BlogBlok[];
  sss: { soru: string; cevap: string }[];
};

const kategoriler: BlogKategori[] = [
  {
    slug: "kombi-rehberi",
    ad: "Kombi Rehberi",
    aciklama:
      "Kombi kullanımı, bakım, basınç ve sık görülen arızalar hakkında uzman teknisyenlerimizden pratik bilgiler.",
  },
  {
    slug: "klima-rehberi",
    ad: "Klima Rehberi",
    aciklama:
      "Klimayla ısınma ve soğutma, gaz dolumu, bakım ve doğru kullanım üzerine anlaşılır rehber yazılar.",
  },
  {
    slug: "tasarruf",
    ad: "Tasarruf ve Verimlilik",
    aciklama:
      "Doğalgaz ve elektrik faturasını düşürmek için kombi ve klima ayarları, termostat kullanımı ve verimlilik ipuçları.",
  },
  {
    slug: "guvenlik",
    ad: "Güvenlik",
    aciklama:
      "Karbonmonoksit, gaz kaçağı ve bacalı cihazlar gibi evde ısınma güvenliğiyle ilgili hayati bilgiler.",
  },
];

const yazilar: BlogYazi[] = [
  {
    slug: "lodosta-bacali-kombi-karbonmonoksit-onlemleri",
    baslik: "Lodosta Bacalı Kombi Kullananlar Dikkat: Karbonmonoksit Zehirlenmesine Karşı 7 Önlem",
    seoBaslik: "Lodosta Bacalı Kombi: Karbonmonoksite Karşı 7 Önlem",
    ozet:
      "Lodos ve fırtınada baca çekişi bozulur, karbonmonoksit eve geri dolabilir. Bacalı kombi ve şofben kullananlar için hayati önlemler ve belirtiler.",
    kategori: "guvenlik",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/teknisyen-atolye.jpg",
      alt: "Isıtma cihazının bağlantılarını kontrol eden teknisyen",
    },
    ilgiliHizmetler: ["kombi-bakimi", "kombi-montaji"],
    icerik: [
      {
        tip: "p",
        metin:
          "İstanbul'da kış aylarında sık görülen lodos ve fırtınalar, yalnızca çatıları ve ağaçları değil evlerimizdeki ısınma cihazlarını da etkiler. Özellikle **bacalı kombi, şofben ve soba** kullanan evlerde, güçlü rüzgâr bacadaki gazın dışarı atılmasını zorlaştırır ve yanma sonucu oluşan gazlar eve geri dolabilir. İstanbul Valiliği ve İGDAŞ da fırtına uyarılarında her yıl bu riske dikkat çekiyor.",
      },
      {
        tip: "p",
        metin:
          "Bu gazların en tehlikelisi karbonmonoksittir: renksiz, kokusuz ve tatsızdır. Bu yüzden fark edilmesi çok zordur ve halk arasında haklı olarak \"sessiz katil\" diye anılır.",
      },
      { tip: "h2", metin: "Lodos Neden Bacalı Cihazlar İçin Tehlikeli?" },
      {
        tip: "p",
        metin:
          "Bacalı cihazlar, yanma için gereken havayı bulundukları odadan alır ve atık gazı doğal çekişle bacadan dışarı verir. Lodosta rüzgârın yönü ve basıncı baca çıkışında ters bir etki yaratabilir; buna **baca tepmesi** denir. Atık gaz yukarı çıkamayınca cihazın bulunduğu odaya, oradan da tüm eve yayılır. Hermetik kombiler ise yanma havasını dışarıdan aldığı ve atık gazı fanla dışarı attığı için bu riske karşı çok daha güvenlidir.",
      },
      { tip: "h2", metin: "Karbonmonoksit Zehirlenmesine Karşı 7 Önlem" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "**Fırtına ve lodos uyarısı varsa** bacalı kombi, şofben ve sobayı yatmadan önce kapatın.",
          "Cihazın bulunduğu ortamdaki **havalandırma menfezlerini asla kapatmayın**; soğuk girmesin diye bantlamak hayati risk oluşturur.",
          "Bacalı cihazın bulunduğu odada, özellikle banyoda ve küçük mutfaklarda **uyumayın**.",
          "Bacanın her ısınma sezonu öncesinde **temizletilmesini ve çekişinin kontrol edilmesini** sağlayın.",
          "Kombinin **yıllık bakımını** yaptırın; bozuk yanma ayarı karbonmonoksit oluşumunu artırır.",
          "Evinize **karbonmonoksit dedektörü** taktırın; uygun fiyatlıdır ve hayat kurtarır.",
          "Bacalı cihazınız eskiyse **hermetik veya yoğuşmalı kombiye geçişi** değerlendirin.",
        ],
      },
      {
        tip: "not",
        ton: "uyari",
        metin:
          "Baş ağrısı, baş dönmesi, bulantı ve halsizlik karbonmonoksit zehirlenmesinin ilk belirtileridir. Evde birden fazla kişide aynı anda görülüyorsa hemen pencereleri açın, cihazı kapatın, temiz havaya çıkın ve 112'yi arayın.",
      },
      { tip: "h2", metin: "Hangi Belirtiler Bacada Sorun Olduğunu Gösterir?" },
      {
        tip: "liste",
        maddeler: [
          "Kombi veya şofbende alevin sarı-turuncu ve isli yanması",
          "Cihazın çevresinde veya duvarda is lekeleri",
          "Rüzgârlı havalarda cihazın sık sık sönmesi",
          "Cihazın bulunduğu odada ağır, boğucu bir hava",
          "Pencere camlarında olağandışı yoğuşma",
        ],
      },
      {
        tip: "p",
        metin:
          "Bu belirtilerden birini fark ederseniz cihazı kullanmaya devam etmeyin. Bir teknisyenin baca çekişini, yanma ayarını ve atık gaz bağlantısını kontrol etmesi gerekir. [Kombi bakımı](/hizmetler/kombi-bakimi) kapsamında bu kontroller standart olarak yapılır.",
      },
      { tip: "h2", metin: "Kalıcı Çözüm: Hermetik veya Yoğuşmalı Kombi" },
      {
        tip: "p",
        metin:
          "Bacalı cihazlar ne kadar iyi bakılırsa bakılsın rüzgâra karşı hassastır. Hermetik ve yoğuşmalı kombiler kapalı yanma odasıyla çalıştığı için ev içindeki havayı kullanmaz ve atık gazı fanla dışarı atar. Eski bir bacalı kombiniz varsa [kombi montajı ve değişimi](/hizmetler/kombi-montaji) hem güvenlik hem de verim açısından en kalıcı çözümdür.",
      },
    ],
    sss: [
      {
        soru: "Hermetik kombi lodosta kapatılmalı mı?",
        cevap:
          "Hermetik kombiler yanma havasını dışarıdan alıp atık gazı fanla dışarı attığı için bacalı cihazlar kadar risk taşımaz. Yine de baca bağlantısının sağlam ve bakımlı olması gerekir; bakım sırasında bu bağlantı kontrol edilir.",
      },
      {
        soru: "Karbonmonoksit dedektörü nereye takılmalı?",
        cevap:
          "Isınma cihazının bulunduğu odaya ve yatak odalarına yakın bir noktaya takılması önerilir. Montaj ve pil değişimi için üreticinin talimatlarına uyun.",
      },
      {
        soru: "Baca temizliği ne sıklıkla yapılmalı?",
        cevap:
          "Bacalı cihaz kullanan evlerde her ısınma sezonu öncesinde, yılda en az bir kez baca temizliği ve çekiş kontrolü yaptırılması önerilir.",
      },
    ],
  },
  {
    slug: "kombiyi-gece-kapatmak-mi-dusukte-birakmak-mi",
    baslik: "Kombiyi Gece Kapatmak mı, Düşükte Bırakmak mı Daha Ekonomik?",
    ozet:
      "Kombiyi gece tamamen kapatmak mı yoksa düşük sıcaklıkta çalıştırmak mı daha az gaz harcatır? Evin yalıtımına göre doğru kullanım ve gece ayarı önerileri.",
    kategori: "tasarruf",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/kombi-servisi.jpg",
      alt: "Teknisyenin pense ile kombi tesisat bağlantısını sıkması",
    },
    ilgiliHizmetler: ["kombi-bakimi", "petek-temizligi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Doğalgaz faturası yükseldikçe en çok sorulan sorulardan biri şu oluyor: Kombiyi gece kapatmak mı daha ekonomik, yoksa açık bırakmak mı? Kısa cevap: **Çoğu evde kombiyi tamamen kapatmak yerine gece sıcaklığını düşürmek daha mantıklıdır.** Ama doğru cevap evinizin yalıtımına ve kullanım alışkanlığınıza göre değişir.",
      },
      { tip: "h2", metin: "Kombiyi Tamamen Kapatınca Ne Oluyor?" },
      {
        tip: "p",
        metin:
          "Kombi kapandığında ev, gece boyunca dış sıcaklığa doğru soğur. Duvarlar, döşeme ve eşyalar da ısısını kaybeder. Sabah kombi açıldığında yalnızca havayı değil, soğumuş tüm yapıyı yeniden ısıtmak gerekir; kombi bu sırada uzun süre tam kapasiteyle çalışır. Yalıtımı zayıf evlerde gece kazanılan tasarruf, sabah bu yüklü ısıtmayla büyük ölçüde geri harcanır.",
      },
      {
        tip: "p",
        metin:
          "Ayrıca çok soğuyan evlerde duvarlarda yoğuşma ve küf riski artar, sabahları konfor ciddi şekilde düşer.",
      },
      { tip: "h2", metin: "Gece Sıcaklığını Düşürmek Neden Daha Mantıklı?" },
      {
        tip: "p",
        metin:
          "Uyurken vücudun ihtiyaç duyduğu sıcaklık gündüze göre daha düşüktür. Üretici ve enerji uzmanlarının önerisi genellikle gündüz **20–22 °C**, gece ise **17–18 °C** civarıdır. Böylece kombi gece kısa aralıklarla ve düşük güçte çalışır, ev aşırı soğumaz ve sabah hedef sıcaklığa çok daha hızlı ulaşılır.",
      },
      {
        tip: "not",
        ton: "bilgi",
        metin:
          "Pratik kural: Oda sıcaklığını her 1 derece düşürmek doğalgaz tüketimini belirgin şekilde azaltır. Kaynaklar bu oranı farklı verse de küçük bir ayarın bile faturaya yansıdığı konusunda hemfikir.",
      },
      { tip: "h2", metin: "Hangi Evde Hangi Yöntem?" },
      { tip: "h3", metin: "Yalıtımlı, ısıyı iyi tutan evler" },
      {
        tip: "p",
        metin:
          "Mantolamalı, ısı yalıtımlı camlara sahip evlerde sıcaklık yavaş düşer. Bu evlerde gece sıcaklığını düşürmek yeterlidir; kısa süreli kapatmalar da büyük konfor kaybı yaratmaz.",
      },
      { tip: "h3", metin: "Yalıtımı zayıf, hızlı soğuyan evler" },
      {
        tip: "p",
        metin:
          "Kombiyi kapatmak yerine düşük sıcaklıkta sabit bırakmak bu evlerde genellikle daha ekonomiktir. Sürekli kapat-aç kombinin de daha sık devreye girip çıkmasına ve parçaların yıpranmasına yol açar.",
      },
      { tip: "h3", metin: "Gün boyu evde kimsenin olmadığı durumlar" },
      {
        tip: "p",
        metin:
          "Uzun süre evde olmayacaksanız sıcaklığı tamamen kapatmak yerine 15–16 °C gibi bir seviyeye çekin. Programlanabilir veya akıllı oda termostatı ile eve dönmeden kısa süre önce ısıtmayı başlatabilirsiniz.",
      },
      { tip: "h2", metin: "En Büyük Tasarruf: Termostat ve Bakım" },
      {
        tip: "liste",
        maddeler: [
          "**Oda termostatı** kullanın: kombi, peteklerin değil odanın sıcaklığına göre çalışır.",
          "Kullanılmayan odalarda **termostatik vanaları** düşük kademeye alın.",
          "Peteklerin önünü kalın perde ve mobilyayla kapatmayın.",
          "Kombinin [yıllık bakımını](/hizmetler/kombi-bakimi) aksatmayın; kirli eşanjör aynı ısı için daha çok gaz yakar.",
          "Petekleriniz alttan soğuksa [petek temizliği](/hizmetler/petek-temizligi) gerekebilir.",
        ],
      },
      {
        tip: "p",
        metin:
          "Kombinizin hangi sıcaklıkta çalışması gerektiğini detaylı merak ediyorsanız [kombi kaç derecede çalıştırılmalı](/blog/kombi-kac-derecede-calistirilmali) yazımıza da göz atın.",
      },
    ],
    sss: [
      {
        soru: "Kombiyi gece kapatmak kombiye zarar verir mi?",
        cevap:
          "Tek başına zarar vermez; ancak çok soğuk havalarda tesisatın donma riski oluşabilir ve sürekli kapat-aç parçaların yıpranmasını hızlandırabilir. Kombilerin donma koruması genellikle cihaz elektrik ve gaza bağlıyken çalışır.",
      },
      {
        soru: "Gece kombi kaç derecede olmalı?",
        cevap:
          "Genel öneri gece oda sıcaklığının 17–18 °C civarında tutulmasıdır. Bebek, yaşlı veya hasta bireylerin olduğu evlerde bu değer biraz daha yüksek tutulabilir.",
      },
    ],
  },
  {
    slug: "kombi-kac-derecede-calistirilmali",
    baslik: "Kombi Kaç Derecede Çalıştırılmalı? Tasarruflu Kullanım Rehberi",
    seoBaslik: "Kombi Kaç Derecede Çalıştırılmalı? Tasarruf Rehberi",
    ozet:
      "Kombide kalorifer ve sıcak su kaç derece olmalı? Oda sıcaklığı, petek suyu ayarı, termostat kullanımı ve faturayı düşüren doğru kombi ayarları.",
    kategori: "tasarruf",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/akilli-termostat.jpg",
      alt: "Duvara monte oda termostatının ayarlanması",
    },
    ilgiliHizmetler: ["kombi-bakimi", "kombi-servisi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Kombinin üzerinde genellikle iki ayar bulunur: **kalorifer (petek) suyu sıcaklığı** ve **kullanım (sıcak su) sıcaklığı**. Bu iki ayar ile oda sıcaklığı sık sık karıştırılır. Oysa faturayı belirleyen asıl şey, evin hangi sıcaklıkta tutulduğu ve kombinin bu sıcaklığa ne kadar verimli ulaştığıdır.",
      },
      { tip: "h2", metin: "İdeal Oda Sıcaklığı Kaç Derece?" },
      {
        tip: "p",
        metin:
          "Uzmanların ve kombi üreticilerinin ortak önerisi; yaşam alanlarında **20–22 °C**, yatak odalarında ve gece saatlerinde **17–19 °C** aralığıdır. Bu aralığın üstüne her çıkışta gaz tüketimi belirgin şekilde artar. 24–25 °C'lik evler hem faturayı şişirir hem de havayı kurutarak konforu düşürür.",
      },
      { tip: "h2", metin: "Kalorifer Suyu (Petek) Sıcaklığı Nasıl Ayarlanmalı?" },
      {
        tip: "p",
        metin:
          "Kalorifer suyu sıcaklığı, kombinin peteklere gönderdiği suyun sıcaklığıdır. Oda termostatı yoksa evin sıcaklığını doğrudan bu ayar belirler. Genel bir başlangıç noktası olarak:",
      },
      {
        tip: "liste",
        maddeler: [
          "**Yoğuşmalı kombilerde** 50–60 °C aralığı; düşük su sıcaklığı yoğuşmayı artırır ve verimi yükseltir.",
          "**Konvansiyonel kombilerde** 60–70 °C aralığı genellikle yeterlidir.",
          "Çok soğuk günlerde kademeli artırın; ayarı en yükseğe almak evi daha hızlı ısıtmaz, sadece daha çok gaz harcar.",
        ],
      },
      {
        tip: "not",
        ton: "bilgi",
        metin:
          "Yoğuşmalı kombiler en verimli seviyesine düşük dönüş suyu sıcaklığında ulaşır. Bu yüzden yoğuşmalı bir kombiyi sürekli en yüksek ayarda kullanmak, cihazın tasarruf avantajını ortadan kaldırır.",
      },
      { tip: "h2", metin: "Sıcak Su (Kullanım Suyu) Kaç Derece Olmalı?" },
      {
        tip: "p",
        metin:
          "Duş ve bulaşık için **45–50 °C** çoğu ev için yeterlidir. Sıcak suyu çok yüksek ayarlayıp sonra soğuk suyla karıştırmak gereksiz gaz tüketir. Ayrıca yüksek sıcaklık, sert sulu bölgelerde eşanjörde kireçlenmeyi hızlandırır.",
      },
      { tip: "h2", metin: "Oda Termostatı Kullanmak Neden Fark Yaratır?" },
      {
        tip: "p",
        metin:
          "Termostatsız bir kombi, peteklerdeki su soğudukça çalışır; evin gerçekten ısınıp ısınmadığını bilmez. Oda termostatı ise ortam sıcaklığını ölçer ve hedef sıcaklığa ulaşıldığında kombiyi durdurur. Programlanabilir veya akıllı termostatlarla gece ve gündüz için farklı sıcaklıklar tanımlayabilir, evde olmadığınız saatlerde tüketimi azaltabilirsiniz.",
      },
      { tip: "h2", metin: "Ayar Doğru Ama Fatura Hâlâ Yüksekse" },
      {
        tip: "p",
        metin:
          "Doğru ayarlara rağmen ev geç ısınıyor veya fatura geçen yıla göre belirgin şekilde yüksekse sorun genellikle ayarda değil cihazda veya tesisattadır:",
      },
      {
        tip: "liste",
        maddeler: [
          "Kirli brülör ve eşanjör yanma verimini düşürür → [kombi bakımı](/hizmetler/kombi-bakimi)",
          "Peteklerde biriken tortu ısı transferini engeller → [petek temizliği](/hizmetler/petek-temizligi)",
          "Düşük tesisat basıncı dolaşımı bozar → [kombi basıncı neden düşer?](/blog/kombi-basinci-neden-duser)",
        ],
      },
    ],
    sss: [
      {
        soru: "Kombiyi en yüksek ayarda çalıştırmak evi daha hızlı ısıtır mı?",
        cevap:
          "Hayır. Kombi zaten tam kapasiteyle çalışır; ayarı en yükseğe almak yalnızca suyun daha yüksek sıcaklığa çıkmasını sağlar, hedefi aşmanıza ve fazla gaz harcamanıza yol açar.",
      },
      {
        soru: "Yoğuşmalı kombi kaç derecede çalıştırılmalı?",
        cevap:
          "Yoğuşmalı kombilerde kalorifer suyunu 50–60 °C aralığında tutmak ve mümkünse oda termostatıyla kullanmak, cihazın yoğuşma avantajından en iyi şekilde yararlanmanızı sağlar.",
      },
      {
        soru: "Kombi ekranındaki sıcaklık oda sıcaklığı mı?",
        cevap:
          "Genellikle hayır. Kombi ekranındaki değer çoğu modelde peteklere giden suyun sıcaklığıdır. Oda sıcaklığını bir termometre veya oda termostatı ile ölçmek gerekir.",
      },
    ],
  },
  {
    slug: "dogalgaz-kokusu-alirsaniz-ne-yapmalisiniz",
    baslik: "Doğalgaz Kokusu Alırsanız Ne Yapmalısınız? Adım Adım Güvenlik Rehberi",
    seoBaslik: "Doğalgaz Kokusu Alırsanız Ne Yapmalısınız?",
    ozet:
      "Evde doğalgaz kokusu aldığınızda ilk dakikalarda yapılması ve kesinlikle yapılmaması gerekenler. 187 Doğalgaz Acil hattı ve gaz kaçağı belirtileri.",
    kategori: "guvenlik",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/kazan-dairesi-tesisat.jpg",
      alt: "Vanalı ve manometreli ısıtma tesisatı boru bağlantıları",
    },
    ilgiliHizmetler: ["kombi-ariza-onarimi", "kombi-bakimi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Doğalgaz aslında kokusuzdur. Evlere ulaştırılan gaza, olası bir kaçağın fark edilebilmesi için dağıtım şirketleri tarafından özel bir koku maddesi eklenir. Bu yüzden evde \"çürük yumurta\" ya da \"sarımsak\" benzeri bir koku aldığınızda bunu asla görmezden gelmeyin.",
      },
      { tip: "h2", metin: "İlk Dakikalarda Yapılması Gerekenler" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "**Elektrik düğmelerine dokunmayın.** Işıkları açıp kapatmayın, priz takıp çıkarmayın; küçük bir kıvılcım bile tehlikelidir.",
          "**Kapı ve pencereleri açarak** ortamı havalandırın.",
          "**Ocak, kombi ve diğer gazlı cihazları kapatın**, ardından sayacın veya ana hattın **gaz vanasını kapatın**.",
          "Çakmak, kibrit kullanmayın; sigara içmeyin.",
          "Evdeki herkesle birlikte **binayı terk edin**; zil yerine kapıyı çalarak komşuları uyarın.",
          "Bina dışına çıktıktan sonra **187 Doğalgaz Acil** hattını arayın.",
        ],
      },
      {
        tip: "not",
        ton: "uyari",
        metin:
          "Gaz kokusu varken evin içinden cep telefonuyla arama yapmayın. Aramayı bina dışında, güvenli bir mesafeden gerçekleştirin.",
      },
      { tip: "h2", metin: "Kesinlikle Yapılmaması Gerekenler" },
      {
        tip: "liste",
        maddeler: [
          "Kaçağın yerini çakmak veya kibritle aramak",
          "Asansör kullanmak",
          "Elektrikli zil çalmak, sigorta kapatıp açmak",
          "Kaçak giderilmeden vanayı tekrar açmak",
          "Bağlantıları kendi başınıza söküp onarmaya çalışmak",
        ],
      },
      { tip: "h2", metin: "Gaz Kaçağının Olası Nedenleri" },
      {
        tip: "p",
        metin:
          "Ev içi kaçakların önemli bir kısmı cihaz bağlantılarından kaynaklanır: ocak hortumunun eskimesi veya yerinden çıkması, kombi gaz bağlantısında gevşeme, vana contalarının yıpranması gibi. Kombiye bağlı bir sorundan şüpheleniyorsanız, gaz dağıtım şirketi hattı güvenli hale getirdikten sonra cihazın bir teknisyen tarafından kontrol edilmesi gerekir.",
      },
      { tip: "h2", metin: "Önlemek İçin Neler Yapabilirsiniz?" },
      {
        tip: "liste",
        maddeler: [
          "Kombinin [yıllık bakımını](/hizmetler/kombi-bakimi) yaptırın; bakımda gaz bağlantıları ve sızdırmazlık kontrol edilir.",
          "Ocak bağlantı hortumunu üreticinin önerdiği sürede yenileyin.",
          "Mümkünse mutfak ve kombi bölgesine **gaz alarm cihazı** taktırın.",
          "Cihaz değişimi ve yeni bağlantıları yalnızca yetkin ekiplere yaptırın.",
        ],
      },
      {
        tip: "p",
        metin:
          "Isınma güvenliğiyle ilgili diğer önemli konu karbonmonoksittir. Bacalı cihaz kullanıyorsanız [lodosta karbonmonoksit önlemleri](/blog/lodosta-bacali-kombi-karbonmonoksit-onlemleri) yazımızı mutlaka okuyun.",
      },
    ],
    sss: [
      {
        soru: "Doğalgaz acil numarası kaç?",
        cevap:
          "Türkiye genelinde doğalgaz acil hattı 187'dir. Gaz kokusu aldığınızda bina dışına çıktıktan sonra bu numarayı arayabilirsiniz.",
      },
      {
        soru: "Kombiden gaz kokusu geliyorsa ne yapmalıyım?",
        cevap:
          "Kombiyi ve gaz vanasını kapatın, ortamı havalandırın, elektrik düğmelerine dokunmayın ve 187'yi arayın. Hat güvenli hale getirildikten sonra kombinin bir teknisyen tarafından kontrol edilmesi gerekir.",
      },
    ],
  },
  {
    slug: "kombi-basinci-neden-duser",
    baslik: "Kombi Basıncı Neden Düşer? Doğru Basınç Kaç Bar Olmalı?",
    ozet:
      "Kombi basıncı neden sürekli düşer veya yükselir? İdeal basınç değeri, kombiye su doldurma adımları ve servis çağırmanız gereken durumlar.",
    kategori: "kombi-rehberi",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/servis-ekipmanlari.jpg",
      alt: "Teknik servis atölyesinde düzenlenmiş pense ve anahtar takımı",
    },
    ilgiliHizmetler: ["kombi-ariza-onarimi", "kombi-servisi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Kombinin ön panelindeki ibreli göstergede ya da ekranda görülen basınç değeri, ısıtma tesisatındaki suyun basıncını gösterir. Basınç çok düşerse kombi güvenlik için kendini kapatır ve genellikle bir arıza kodu verir; çok yükselirse emniyet ventilinden su atmaya başlar.",
      },
      { tip: "h2", metin: "İdeal Kombi Basıncı Kaç Bar?" },
      {
        tip: "p",
        metin:
          "Çoğu duvar tipi kombide soğuk tesisatta önerilen basınç **1–1,5 bar** aralığıdır. Kombi çalışıp su ısındıkça basınç biraz yükselir; bu normaldir. Isınmış tesisatta 2 bar civarı da kabul edilebilir. Kesin değerler için kombinizin kullanım kılavuzuna bakın.",
      },
      { tip: "h2", metin: "Basıncın Düşmesinin En Yaygın Nedenleri" },
      {
        tip: "liste",
        maddeler: [
          "**Tesisatta su kaçağı:** petek vanaları, rakor bağlantıları veya duvar içi borulardaki küçük sızıntılar.",
          "**Peteklerin havası alındıktan sonra** su eksilmesi; hava alma işleminden sonra basıncın tamamlanması gerekir.",
          "**Genleşme tankı ön basıncının düşmesi:** tank görevini yapamayınca basınç ısınınca fırlar, soğuyunca düşer.",
          "**Emniyet ventilinin su kaçırması:** genellikle aşırı basınç veya ventilin yıpranmasıyla olur.",
          "**Eşanjörde iç kaçak:** daha nadir görülür, teknisyen tespiti gerekir.",
        ],
      },
      { tip: "h2", metin: "Kombiye Su Nasıl Doldurulur?" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "Kombiyi kapatın ve tesisatın biraz soğumasını bekleyin.",
          "Kombinin altındaki **doldurma musluğunu** bulun (genellikle mavi veya beyaz başlıklı küçük bir vana).",
          "Musluğu yavaşça açın ve göstergeyi izleyin.",
          "Basınç **1,5 bar** civarına geldiğinde musluğu sıkıca kapatın.",
          "Kombiyi tekrar çalıştırın ve arıza kodunun silindiğini kontrol edin.",
        ],
      },
      {
        tip: "not",
        ton: "uyari",
        metin:
          "Musluğu kapatmayı unutmak basıncın 3 barın üstüne çıkmasına ve emniyet ventilinden su atılmasına yol açar. Doldurma sırasında göstergeden gözünüzü ayırmayın.",
      },
      { tip: "h2", metin: "Ne Zaman Servis Çağırmalısınız?" },
      {
        tip: "p",
        metin:
          "Bir kez su doldurup sorun çözülüyorsa endişeye gerek yoktur. Ancak aşağıdaki durumlarda tesisatta veya kombide bir arıza vardır ve doldurmaya devam etmek sorunu çözmez:",
      },
      {
        tip: "liste",
        maddeler: [
          "Basınç birkaç gün içinde tekrar düşüyorsa",
          "Kombi ısınınca basınç 2,5–3 bara çıkıyorsa",
          "Kombinin altından veya emniyet ventilinden su damlıyorsa",
          "Doldurmaya rağmen arıza kodu silinmiyorsa",
        ],
      },
      {
        tip: "p",
        metin:
          "Bu belirtilerde [kombi arıza onarımı](/hizmetler/kombi-ariza-onarimi) için ekibimiz genleşme tankı basıncını, emniyet ventilini ve tesisatı kontrol ederek kaçağın kaynağını bulur.",
      },
    ],
    sss: [
      {
        soru: "Kombi basıncı 0 bar gösteriyorsa ne yapmalıyım?",
        cevap:
          "Kombiyi kapatıp doldurma musluğundan basıncı 1,5 bar civarına getirin. Basınç kısa sürede tekrar sıfıra düşüyorsa tesisatta kaçak vardır; kombiyi çalıştırmadan servis çağırın.",
      },
      {
        soru: "Kombi basıncı yüksekse ne olur?",
        cevap:
          "3 barın üzerine çıkan basınçta emniyet ventili su atmaya başlar. Basıncı peteklerin hava alma vanasından kontrollü şekilde su boşaltarak düşürebilirsiniz; sorun tekrarlıyorsa genleşme tankı kontrol edilmelidir.",
      },
      {
        soru: "Kombiye ne sıklıkla su eklemek normaldir?",
        cevap:
          "Sağlıklı bir tesisatta yılda birkaç kez, özellikle petek havası alındıktan sonra su eklemek normaldir. Haftalık veya daha sık su ekleme ihtiyacı kaçak olduğunu gösterir.",
      },
    ],
  },
  {
    slug: "petek-alti-soguk-ustu-sicak-nedenleri",
    baslik: "Petek Altı Soğuk Üstü Sıcak: Nedenleri ve Kesin Çözümü",
    ozet:
      "Peteğin alt kısmı soğuk üst kısmı sıcaksa sorun genellikle tortu birikimidir. Nedenleri, evde yapabilecekleriniz ve petek temizliğinin ne zaman gerektiği.",
    kategori: "kombi-rehberi",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/petek-temizligi.jpg",
      alt: "Pencere altındaki döküm petek (radyatör)",
    },
    ilgiliHizmetler: ["petek-temizligi", "kombi-bakimi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Kombi çalışıyor, sıcak su geliyor ama oda bir türlü ısınmıyor. Peteğe dokunduğunuzda üst kısmı sıcak, alt kısmı ise soğuk. Bu, ısıtma tesisatında en sık karşılaşılan sorunlardan biridir ve çoğu zaman tek bir nedene işaret eder: **peteğin dibinde biriken tortu ve çamur.**",
      },
      { tip: "h2", metin: "Neden Peteğin Altı Soğuk Kalır?" },
      {
        tip: "p",
        metin:
          "Isıtma tesisatındaki su yıllar içinde boruların ve peteklerin iç yüzeyinden kopan pas, kireç ve çamurla kirlenir. Bu partiküller ağır olduğu için peteğin alt bölümünde birikir. Sıcak su üstteki temiz kanallardan geçip giderken alttaki tıkalı bölüme ulaşamaz; petek ancak yarısına kadar ısınır.",
      },
      {
        tip: "p",
        metin:
          "Bunun tersi, yani **üstü soğuk altı sıcak** petek ise genellikle tortuyu değil, peteğin üst kısmında biriken **havayı** gösterir. Bu durumda peteğin havasını almak çoğu zaman yeterlidir.",
      },
      { tip: "h2", metin: "Evde Kontrol Edebilecekleriniz" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "Petek vanasının ve varsa termostatik başlığın tamamen açık olduğunu kontrol edin.",
          "Peteğin üst köşesindeki hava alma tapasından havayı alın; su gelmeye başlayınca kapatın.",
          "Hava aldıktan sonra kombi basıncını kontrol edip gerekirse 1,5 bara tamamlayın.",
          "Sorun tek bir petekte değil birçok petekte varsa tesisat genelinde kirlenme olabilir.",
        ],
      },
      {
        tip: "not",
        ton: "bilgi",
        metin:
          "Hava almak üstü soğuk peteklerde işe yarar; altı soğuk peteklerde ise genellikle sonuç vermez. Bu durumda tortunun tesisattan uzaklaştırılması gerekir.",
      },
      { tip: "h2", metin: "Kesin Çözüm: Makineli Petek Temizliği" },
      {
        tip: "p",
        metin:
          "[Petek temizliği](/hizmetler/petek-temizligi) sırasında tesisattaki kirli su tahliye edilir, özel bir pompa ile sisteme temizlik solüsyonu sirküle edilir ve tortu dışarı atılır. Ağır kirlenmiş peteklerde petekler tek tek sökülerek yıkanabilir. İşlem sonunda tesisat temiz suyla doldurulur ve kombi tekrar devreye alınır.",
      },
      { tip: "h3", metin: "Petek temizliğinin faydaları" },
      {
        tip: "liste",
        maddeler: [
          "Petekler baştan sona eşit ısınır, odalar daha hızlı ısınır.",
          "Kombi hedef sıcaklığa daha kısa sürede ulaşır, gaz tüketimi azalır.",
          "Kombinin pompası ve eşanjörü kirden korunur, arıza riski düşer.",
        ],
      },
      { tip: "h2", metin: "Ne Sıklıkla Yapılmalı?" },
      {
        tip: "p",
        metin:
          "Tesisatın yaşına ve suyun sertliğine göre değişmekle birlikte, birkaç yılda bir petek temizliği yaptırılması önerilir. 5 yılı aşkın süredir hiç temizlik yapılmamış tesisatlarda ya da yeni bir kombi takılmadan önce petek temizliği özellikle önemlidir. Kombi bakımıyla aynı randevuda yaptırmak hem zaman kazandırır hem de verimi en üst seviyeye çıkarır.",
      },
    ],
    sss: [
      {
        soru: "Petek temizliği ne kadar sürer?",
        cevap:
          "Ortalama bir dairede makineli petek temizliği tesisatın büyüklüğüne ve kirlilik seviyesine göre birkaç saat içinde tamamlanır.",
      },
      {
        soru: "Petek temizliği yeni kombiden önce yapılmalı mı?",
        cevap:
          "Evet, önerilir. Eski tesisattaki tortu yeni kombinin eşanjörüne ve pompasına zarar verebilir; bu yüzden kombi değişiminden önce tesisatın temizlenmesi cihaz ömrünü uzatır.",
      },
    ],
  },
  {
    slug: "kombi-bakimi-neden-onemli",
    baslik: "Kombi Bakımı Neden Önemli? Bakımda Neler Yapılır?",
    ozet:
      "Yıllık kombi bakımı faturayı düşürür, arızaları önler ve güvenliği artırır. Bakımda yapılan işlemler, ideal zamanı ve bakım yaptırmamanın riskleri.",
    kategori: "kombi-rehberi",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/kombi-bakim-teknik-servis.jpg",
      alt: "Eldivenli teknisyenin kapağı açılmış kombide sirkülasyon pompasını kontrol etmesi",
    },
    ilgiliHizmetler: ["kombi-bakimi", "petek-temizligi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Kombi, evin en çok çalışan cihazlarından biridir: kış boyunca günde saatlerce ısıtma yapar, yıl boyunca sıcak su sağlar. Bu yoğun kullanım sonucunda içinde kurum, kireç ve kir birikir, ayarlar zamanla kayar. **Yıllık bakım**, bu birikimi temizleyip cihazı fabrika verimine yaklaştırmanın tek yoludur.",
      },
      { tip: "h2", metin: "Bakım Yaptırmanın 4 Önemli Faydası" },
      {
        tip: "liste",
        maddeler: [
          "**Daha düşük fatura:** Temiz brülör ve eşanjör aynı ısıyı daha az gazla üretir. Bakımlı ve bakımsız kombi arasındaki fark faturaya doğrudan yansır.",
          "**Daha az arıza:** Küçük sorunlar büyümeden fark edilir; kışın ortasında kombisiz kalma riski azalır.",
          "**Güvenlik:** Yanma ayarı, gaz bağlantıları ve baca/atık gaz hattı kontrol edilir; karbonmonoksit ve gaz kaçağı riskleri en aza indirilir.",
          "**Daha uzun cihaz ömrü:** Düzenli bakımlı kombiler daha uzun süre sorunsuz çalışır.",
        ],
      },
      { tip: "h2", metin: "Kombi Bakımında Neler Yapılır?" },
      {
        tip: "liste",
        maddeler: [
          "Brülör ve yanma odasının temizlenmesi",
          "Eşanjörün kontrolü ve gerekiyorsa temizlenmesi",
          "Su ve gaz filtrelerinin temizliği",
          "Gaz basıncı ve yanma ayarının ölçülüp düzeltilmesi",
          "Genleşme tankı ön basıncının kontrolü ve gerekiyorsa tamamlanması",
          "Emniyet ventili, sirkülasyon pompası ve sensörlerin kontrolü",
          "Baca veya hermetik atık gaz bağlantısının güvenlik kontrolü",
          "Isıtma ve sıcak su modlarında test",
        ],
      },
      {
        tip: "p",
        metin:
          "Bakımın kapsamı ve süreci hakkında detaylı bilgiyi [kombi bakımı](/hizmetler/kombi-bakimi) sayfamızda bulabilirsiniz.",
      },
      { tip: "h2", metin: "Kombi Bakımı Ne Zaman Yapılmalı?" },
      {
        tip: "p",
        metin:
          "En doğru zaman **ısınma sezonu başlamadan önce**, yani eylül–ekim aylarıdır. Bu dönemde randevu bulmak kolaydır ve olası bir arıza soğuklar başlamadan giderilir. Bakımı kaçırdıysanız sezon içinde de yaptırabilirsiniz; geç yapılan bakım, hiç yapılmayan bakımdan her zaman iyidir.",
      },
      {
        tip: "not",
        ton: "bilgi",
        metin:
          "Bakım cihazın kendisiyle ilgilidir; petek ve tesisat içindeki tortu için ayrıca petek temizliği gerekir. İkisini aynı randevuda yaptırmak verim artışını en üst düzeye çıkarır.",
      },
      { tip: "h2", metin: "Bakım Zamanının Geldiğini Gösteren İşaretler" },
      {
        tip: "liste",
        maddeler: [
          "Ev eskisine göre daha geç ısınıyor",
          "Doğalgaz faturası benzer kullanıma rağmen arttı",
          "Kombi sık sık devreye girip çıkıyor",
          "Alev rengi sarıya döndü veya cihazdan farklı sesler geliyor",
          "Son bakımın üzerinden bir yıldan fazla zaman geçti",
        ],
      },
      {
        tip: "p",
        metin:
          "Bakımın yanında doğru kullanım da önemlidir: [kombi kaç derecede çalıştırılmalı](/blog/kombi-kac-derecede-calistirilmali) yazımızda faturayı düşüren ayarları anlattık.",
      },
    ],
    sss: [
      {
        soru: "Kombi bakımı ne kadar sürer?",
        cevap:
          "Standart bir periyodik bakım, cihazın durumuna göre genellikle 45 dakika ile 1,5 saat arasında tamamlanır.",
      },
      {
        soru: "Yeni kombiye bakım gerekir mi?",
        cevap:
          "Evet. Yeni kombiler de yıllık bakıma ihtiyaç duyar; üreticilerin çoğu garanti koşullarında düzenli bakımı şart koşar.",
      },
      {
        soru: "Kombi bakımını kendim yapabilir miyim?",
        cevap:
          "Basınç kontrolü ve petek havası alma gibi işlemleri kendiniz yapabilirsiniz; ancak yanma ayarı, gaz bağlantıları ve brülör temizliği gibi işlemler uzmanlık ve ölçüm cihazı gerektirir.",
      },
    ],
  },
  {
    slug: "klima-ile-isinmak-ekonomik-mi",
    baslik: "Klima ile Isınmak Ekonomik mi? Kışın Klima Kullanım Rehberi",
    ozet:
      "Klima ile ısınmak kombiye göre ekonomik mi? Inverter klimaların kışın verimi, doğru derece ayarı ve klimayı ısıtmada verimli kullanmanın yolları.",
    kategori: "klima-rehberi",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/klima-servisi.jpg",
      alt: "Salon duvarına monte edilmiş split klima iç ünitesi",
    },
    ilgiliHizmetler: ["klima-servisi", "klima-gaz-dolumu"],
    icerik: [
      {
        tip: "p",
        metin:
          "Elektrikli ısıtıcılara göre çok daha verimli olan klimalar, özellikle ara mevsimlerde ve doğalgazın olmadığı odalarda iyi bir ısınma seçeneğidir. Peki klima ile ısınmak gerçekten ekonomik mi? Cevap; klimanın tipine, dış hava sıcaklığına ve nasıl kullanıldığına bağlı.",
      },
      { tip: "h2", metin: "Klima Nasıl Isıtır?" },
      {
        tip: "p",
        metin:
          "Klima ısıtma modunda bir **ısı pompası** gibi çalışır: dış ortamdaki havadan ısı çekip içeri taşır. Elektriği doğrudan ısıya çeviren fanlı ısıtıcı veya yağlı radyatörlerden farklı olarak, harcadığı her birim elektriğe karşılık birkaç kat ısı enerjisi sağlayabilir. Bu yüzden doğru koşullarda oldukça verimlidir.",
      },
      { tip: "h2", metin: "Hangi Koşullarda Ekonomiktir?" },
      {
        tip: "liste",
        maddeler: [
          "**Inverter klimalarda:** Kompresör hızını ihtiyaca göre ayarladığı için sürekli dur-kalk yapan eski tip klimalara göre çok daha az elektrik harcar.",
          "**Ilıman kış günlerinde:** Dış sıcaklık düştükçe klimanın ısıtma verimi azalır. İstanbul gibi kışları görece ılıman şehirlerde bu durum avantajdır.",
          "**Tek oda veya ek ısıtma ihtiyacında:** Tüm evi kombiyle ısıtmak yerine yalnızca kullanılan odayı klimayla ısıtmak tasarruf sağlayabilir.",
        ],
      },
      {
        tip: "not",
        ton: "bilgi",
        metin:
          "Ekonomiklik karşılaştırması bölgedeki elektrik ve doğalgaz tarifelerine göre değişir. Klimanızın enerji etiketindeki ısıtma sınıfı (SCOP) ne kadar yüksekse ısıtmada o kadar verimlidir.",
      },
      { tip: "h2", metin: "Kışın Klima Kaç Derecede Kullanılmalı?" },
      {
        tip: "p",
        metin:
          "Isıtma modunda **20–22 °C** ayarı çoğu kişi için yeterli konforu sağlar. Klimayı 27–28 °C gibi yüksek değerlere ayarlamak odayı daha hızlı ısıtmaz, yalnızca kompresörün daha uzun ve yüksek güçte çalışmasına neden olur.",
      },
      { tip: "h2", metin: "Klimayı Isıtmada Verimli Kullanmanın 5 Yolu" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "**Filtreleri düzenli temizleyin.** Tıkalı filtre hava akışını azaltır, verimi düşürür.",
          "Kanatları **aşağıya** yönlendirin; sıcak hava yükseldiği için bu şekilde oda daha dengeli ısınır.",
          "Kapı ve pencereleri kapalı tutun, odayı kısa ve etkili havalandırın.",
          "Sık aç-kapa yapmak yerine sabit ve makul bir sıcaklıkta çalıştırın.",
          "Dış ünitenin önünü kapatmayın; karlı havalarda çevresini temizleyin.",
        ],
      },
      { tip: "h2", metin: "Klima Isıtmıyorsa Neye Bakmalı?" },
      {
        tip: "p",
        metin:
          "Isıtma modunda dış ünitenin zaman zaman **defrost** (buz çözme) yapması ve bu sırada iç ünitenin kısa süre sıcak hava üflememesi normaldir. Ancak klima uzun süre ılık hava veriyorsa veya hiç ısıtmıyorsa gaz eksikliği, kirli filtre ya da sensör arızası olabilir. Gaz eksikliği belirtilerini [klima gazı biter mi](/blog/klima-gazi-biter-mi) yazımızda anlattık; arıza durumunda [klima servisi](/hizmetler/klima-servisi) ekibimiz yerinde kontrol yapar.",
      },
    ],
    sss: [
      {
        soru: "Klima mı kombi mi daha ucuza ısıtır?",
        cevap:
          "Bu, elektrik ve doğalgaz tarifelerine, klimanın verimliliğine ve evin yalıtımına bağlıdır. Inverter klimalar ılıman havalarda ve tek oda ısıtmada genellikle avantajlıdır; tüm evin sürekli ısıtılmasında kombi çoğu zaman daha uygun bir seçenektir.",
      },
      {
        soru: "Klima kışın neden su damlatır veya buhar çıkarır?",
        cevap:
          "Isıtma modunda dış ünite defrost yaparken üzerindeki buz çözülür; bu sırada su akması ve buhar görülmesi normaldir. İç üniteden su damlıyorsa drenaj hattı kontrol edilmelidir.",
      },
    ],
  },
  {
    slug: "klima-gazi-biter-mi",
    baslik: "Klima Gazı Biter mi? Gaz Dolumu Gerektiren 5 Belirti",
    ozet:
      "Klima gazı normalde azalmaz; azalıyorsa kaçak vardır. Gaz eksikliğinin 5 belirtisi, kaçak kontrolünün önemi ve doğru gaz dolumu nasıl yapılır.",
    kategori: "klima-rehberi",
    yayinTarihi: "2026-12-01",
    gorsel: {
      src: "/images/klima-gaz-dolumu.jpg",
      alt: "Manometreli gaz vanası ve kırmızı servis anahtarı",
    },
    ilgiliHizmetler: ["klima-gaz-dolumu", "klima-servisi"],
    icerik: [
      {
        tip: "p",
        metin:
          "Klima kullanıcıları arasında yaygın bir inanış vardır: \"Klimanın gazı her yıl biter, her yıl doldurulmalı.\" Oysa gerçek bunun tam tersidir. Klima **kapalı devre** bir sistemdir; soğutucu gaz sürekli olarak iç ve dış ünite arasında dolaşır ve kullanıldıkça tükenmez.",
      },
      { tip: "h2", metin: "Klima Gazı Neden Azalır?" },
      {
        tip: "p",
        metin:
          "Gazın azalmasının tek nedeni **kaçaktır**. Kaçak çoğu zaman montaj sırasında yeterince sıkılmamış rakor bağlantılarından, hasar görmüş bakır borulardan veya zamanla aşınan valflerden kaynaklanır. Vakumlama yapılmadan devreye alınan klimalarda sistemde kalan nem de zamanla korozyona ve kaçağa yol açabilir.",
      },
      { tip: "h2", metin: "Gaz Eksikliğinin 5 Belirtisi" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "**Klima çalışıyor ama yeterince soğutmuyor** veya ısıtmıyor.",
          "**Dış ünitenin bakır borularında buzlanma** görülüyor.",
          "Soğutma başlangıçta iyi, **zamanla zayıflıyor.**",
          "İç üniteden **hafif tıslama** sesi geliyor.",
          "Klima hedef sıcaklığa ulaşamadığı için **sürekli çalışıyor**, elektrik tüketimi artıyor.",
        ],
      },
      {
        tip: "not",
        ton: "uyari",
        metin:
          "Kaçak giderilmeden yapılan gaz dolumu geçici bir çözümdür; gaz kısa sürede yeniden azalır ve kompresör yorulur. Doğru servis önce kaçağı bulur, sonra doldurur.",
      },
      { tip: "h2", metin: "Doğru Gaz Dolumu Nasıl Yapılır?" },
      {
        tip: "liste",
        sirali: true,
        maddeler: [
          "**Kaçak tespiti:** Bağlantılar ve boru hattı kontrol edilir, kaçak noktası bulunur.",
          "**Onarım:** Kaçak noktası onarılır; gerekirse bağlantılar yenilenir.",
          "**Vakumlama:** Sistemdeki hava ve nem vakum pompasıyla alınır.",
          "**Dolum:** Cihaz etiketindeki tip (R32, R410A vb.) ve miktarda gaz doldurulur.",
          "**Test:** Basınç ve soğutma/ısıtma performansı ölçülür.",
        ],
      },
      {
        tip: "p",
        metin:
          "Yanlış tipte veya yanlış miktarda gaz doldurmak kompresöre kalıcı zarar verebilir. Bu yüzden [klima gaz dolumu](/hizmetler/klima-gaz-dolumu) mutlaka uygun ekipmana sahip bir ekip tarafından yapılmalıdır.",
      },
      { tip: "h2", metin: "Belirti Gaz Eksikliği Değilse?" },
      {
        tip: "p",
        metin:
          "Yetersiz soğutma veya ısıtmanın her zaman gazla ilgisi yoktur. Kirli filtreler, tıkalı iç ünite serpantini, kirlenmiş dış ünite veya sensör arızaları da benzer belirtiler verir. Bu yüzden ilk adım her zaman doğru teşhistir. [Klima servisi](/hizmetler/klima-servisi) kapsamında cihazınızı bütün olarak kontrol ediyoruz.",
      },
    ],
    sss: [
      {
        soru: "Klimaya her yıl gaz doldurulmalı mı?",
        cevap:
          "Hayır. Kaçak yoksa klima gazı azalmaz. Her yıl gaz ihtiyacı doğuyorsa sistemde kaçak vardır ve önce onun onarılması gerekir.",
      },
      {
        soru: "Klima gaz dolumu ne kadar sürer?",
        cevap:
          "Kaçak kontrolü, vakumlama ve dolum dahil işlem genellikle 1–2 saat içinde tamamlanır; kaçak onarımı gerekiyorsa süre uzayabilir.",
      },
    ],
  },
];

// ---- Getter'lar (async: ileride CMS/DB'den gelecek) ----

export async function getBlogKategorileri(): Promise<BlogKategori[]> {
  return kategoriler;
}

export async function getBlogKategorisi(slug: string): Promise<BlogKategori | undefined> {
  return kategoriler.find((k) => k.slug === slug);
}

/** Yeniden eskiye sıralı tüm yazılar. Aynı tarihteki yazılar dizideki sırayı korur. */
export async function getBlogYazilari(): Promise<BlogYazi[]> {
  return [...yazilar].sort((a, b) => b.yayinTarihi.localeCompare(a.yayinTarihi));
}

export async function getBlogYazisi(slug: string): Promise<BlogYazi | undefined> {
  return yazilar.find((y) => y.slug === slug);
}

export async function getKategoriYazilari(kategori: string): Promise<BlogYazi[]> {
  const tum = await getBlogYazilari();
  return tum.filter((y) => y.kategori === kategori);
}

/** Bir hizmetle ilişkilendirilmiş yazılar — hizmet sayfalarında "ilgili yazılar" için. */
export async function getHizmetYazilari(hizmetSlug: string, adet = 3): Promise<BlogYazi[]> {
  const tum = await getBlogYazilari();
  return tum.filter((y) => y.ilgiliHizmetler.includes(hizmetSlug)).slice(0, adet);
}

/** Aynı kategoriden, sonra ortak hizmetten yazılar. */
export async function getIlgiliYazilar(yazi: BlogYazi, adet = 3): Promise<BlogYazi[]> {
  const tum = (await getBlogYazilari()).filter((y) => y.slug !== yazi.slug);
  const puan = (y: BlogYazi) =>
    (y.kategori === yazi.kategori ? 2 : 0) +
    y.ilgiliHizmetler.filter((h) => yazi.ilgiliHizmetler.includes(h)).length;
  return tum
    .map((y, i) => ({ y, p: puan(y), i }))
    .sort((a, b) => b.p - a.p || a.i - b.i)
    .slice(0, adet)
    .map(({ y }) => y);
}

/** Yaklaşık okuma süresi (dakika), dakikada ~200 kelime. */
export function okumaSuresi(yazi: BlogYazi): number {
  const metin = yazi.icerik
    .map((b) => (b.tip === "liste" ? b.maddeler.join(" ") : b.metin))
    .join(" ");
  const kelime = metin.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kelime / 200));
}

/** Blok listesindeki H2 başlıkları — içindekiler tablosu ve çapa id'leri için. */
export function baslikId(metin: string): string {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
