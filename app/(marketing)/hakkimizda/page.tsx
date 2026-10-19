import type { Metadata } from "next";
import { ShieldCheck, Clock, Wrench, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { isletme } from "@/lib/data/isletme";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${isletme.ad} olarak İstanbul genelinde kombi ve klima teknik servis hizmeti veriyoruz. Deneyimimiz, çalışma prensiplerimiz ve hizmet anlayışımız hakkında bilgi alın.`,
  alternates: { canonical: "/hakkimizda" },
};

const breadcrumbItems = [
  { name: "Anasayfa", path: "/" },
  { name: "Hakkımızda", path: "/hakkimizda" },
];

const ilkeler = [
  {
    icon: ShieldCheck,
    baslik: "Şeffaf Fiyatlandırma",
    aciklama:
      "Arıza tespiti sonrası net fiyat sunarız; onayınız olmadan hiçbir işlem veya parça değişimi yapılmaz.",
  },
  {
    icon: Clock,
    baslik: "Hızlı Müdahale",
    aciklama:
      "Bölge bazlı çalışan ekiplerimiz sayesinde talebinizi aldıktan sonra genellikle aynı gün içinde adresinize ulaşırız.",
  },
  {
    icon: Wrench,
    baslik: "Doğru İşçilik",
    aciklama:
      "Kombi ve klimanın markasına ve modeline uygun, kalıcı çözüm üreten onarım yaklaşımını benimseriz.",
  },
  {
    icon: Users,
    baslik: "Müşteri Odaklılık",
    aciklama:
      "Her işlem öncesi durumu anlaşılır şekilde anlatır, kararı size bırakırız.",
  },
];

export default function HakkimizdaPage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema(breadcrumbItems)]} />

      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Users}
        title="Hakkımızda"
        description={`${isletme.ad} olarak İstanbul genelinde kombi ve klima teknik servis hizmeti veriyoruz.`}
      />

      <Container className="max-w-3xl space-y-4 pt-14 pb-16 sm:pt-20">
        <p className="leading-relaxed text-slate-700">
          {/* TODO: Gerçek şirket hikayesi, kuruluş yılı ve deneyim bilgisiyle güncellenmeli */}
          Ekibimiz, kombi ve klima sistemlerinin bakım, arıza tespiti ve
          onarımı konusunda uzmanlaşmış teknisyenlerden oluşur. Bölgeyi ve
          bölgedeki bina tiplerini yakından tanıdığımız için hem bireysel
          konutlarda hem site/apartman yönetimlerinde hızlı ve isabetli
          çözümler üretiyoruz.
        </p>
        <p className="leading-relaxed text-slate-700">
          Amacımız, kombi veya klima arızası yaşadığınızda sizi belirsizlikte
          bırakmamak: arızayı yerinde, açık şekilde anlatıyor, net fiyat
          sunuyor ve onayınız olmadan işleme başlamıyoruz. Yaptığımız her
          işçiliği garanti kapsamına alıyoruz.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {ilkeler.map((ilke) => (
            <div key={ilke.baslik}>
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <ilke.icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-bold text-slate-900">{ilke.baslik}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{ilke.aciklama}</p>
            </div>
          ))}
        </div>
      </Container>

      <CtaBanner />
    </>
  );
}
