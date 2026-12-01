import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { AppointmentSection } from "@/components/sections/AppointmentSection";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BlogSection } from "@/components/sections/BlogSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";
import { isletme } from "@/lib/data/isletme";

const anasayfaSss = [
  {
    soru: "Hangi bölgelere kombi ve klima servisi veriyorsunuz?",
    cevap:
      "İstanbul Avrupa Yakası'nın 25 ilçesinin tamamına servis veriyoruz. Bahçelievler'deki servis merkezimize yakın ilçelerde genellikle aynı gün, Silivri, Çatalca, Arnavutköy ve Büyükçekmece gibi uzak ilçelerde ise randevulu olarak adresinize geliyoruz. Tüm ilçeleri Hizmet Bölgeleri sayfasında görebilirsiniz.",
  },
  {
    soru: "Arıza tespiti için ücret alıyor musunuz?",
    cevap:
      "Hayır, arıza tespiti ücretsizdir. Onarım için net fiyatı tespit sonrasında sizinle paylaşıyor, onayınız olmadan işleme başlamıyoruz.",
  },
  {
    soru: "Aynı gün servis garantisi var mı?",
    cevap:
      "Yoğun çalıştığımız bölgelerde taleplerin büyük kısmına aynı gün içinde yerinde müdahale ediyoruz. Kesin saat, talebinizi aldığımızda bölge yoğunluğuna göre netleşir.",
  },
  {
    soru: "Yaptığınız işçilikte garanti var mı?",
    cevap:
      "Evet, yapılan onarım ve değişen parçalar garanti kapsamındadır. Garanti süresi ve kapsamı servis öncesi tarafınıza bildirilir.",
  },
];

export default function AnasayfaPage() {
  return (
    <>
      <JsonLd data={faqSchema(anasayfaSss)} />
      <Hero
        baslik={`İstanbul'da Güvenilir Kombi ve Klima Servisi`}
        aciklama={`${isletme.ad} olarak İstanbul genelinde kombi ve klima bakım, arıza tespit ve onarım hizmeti veriyoruz. Aynı gün yerinde müdahale, ücretsiz arıza tespiti ve garantili işçilikle yanınızdayız.`}
      />
      <TrustStrip />
      <ServiceGrid />
      <AboutSection />
      <ProcessSteps />
      <WhyUs />
      <ReviewsSection />
      <BrandsSection />
      <ServiceAreas />
      <AppointmentSection />
      <FaqSection items={anasayfaSss} />
      <BlogSection />
      <CtaBanner />
    </>
  );
}
