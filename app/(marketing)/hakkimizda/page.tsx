import type { Metadata } from "next";
import { ShieldCheck, Clock, Wrench, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { isletme } from "@/lib/data/isletme";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${isletme.ad}: ${isletme.kurulusYili} yılından bu yana Bahçelievler merkezli kombi ve klima teknik servisi. Ekibimiz, çalışma ilkelerimiz ve hizmet anlayışımız.`,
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
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />

      <PageHero
        breadcrumbItems={breadcrumbItems}
        icon={Users}
        title="Hakkımızda"
        description={`${isletme.kurulusYili} yılından bu yana ${isletme.adres.ilce} merkezli ekibimizle İstanbul Avrupa Yakası'nda kombi ve klima teknik servis hizmeti veriyoruz.`}
      />

      <Container className="max-w-3xl space-y-4 pt-14 pb-16 sm:pt-20">
        {/* GEÇİCİ METİN: Kullanıcı onayıyla örnek olarak yazıldı. Gerçek şirket
            hikayesi (kuruluş, kurucu, ekip) netleşince güncellenmeli —
            kuruluş yılı lib/data/isletme.ts'deki kurulusYili'nden gelir. */}
        <h2 className="font-display text-2xl font-bold text-slate-900">Hikayemiz</h2>
        <p className="leading-relaxed text-slate-700">
          {isletme.ad}, {isletme.kurulusYili} yılında {isletme.adres.ilce}&apos;de küçük bir
          kombi servis ekibi olarak yola çıktı. İlk yıllarda yalnızca çevre mahallelerdeki
          kombi bakım ve arıza taleplerine yetişmeye çalışırken, müşterilerimizin
          önerileriyle kısa sürede komşu ilçelerden de çağrı almaya başladık.
        </p>
        <p className="leading-relaxed text-slate-700">
          Yaz aylarında gelen klima talepleri arttıkça ekibimizi klima montajı, bakımı ve
          gaz dolumu konusunda da uzmanlaştırdık. Bugün Şirinevler&apos;deki servis
          merkezimizden İstanbul Avrupa Yakası&apos;nın tüm ilçelerine kombi, petek
          temizliği ve klima hizmeti veriyoruz.
        </p>

        <h2 className="pt-6 font-display text-2xl font-bold text-slate-900">Nasıl Çalışırız?</h2>
        <p className="leading-relaxed text-slate-700">
          Ekibimiz, kombi ve klima sistemlerinin bakım, arıza tespiti ve onarımı konusunda
          uzmanlaşmış teknisyenlerden oluşur. Bölgeyi ve bölgedeki bina tiplerini yakından
          tanıdığımız için hem bireysel konutlarda hem site ve apartman yönetimlerinde hızlı
          ve isabetli çözümler üretiyoruz.
        </p>
        <p className="leading-relaxed text-slate-700">
          Amacımız, kombi veya klima arızası yaşadığınızda sizi belirsizlikte bırakmamak:
          arızayı yerinde, açık şekilde anlatıyor, net fiyat sunuyor ve onayınız olmadan
          işleme başlamıyoruz. Yaptığımız her işçiliği garanti kapsamına alıyoruz.
        </p>

        <h2 className="pt-6 font-display text-2xl font-bold text-slate-900">İlkelerimiz</h2>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {ilkeler.map((ilke) => (
            <div key={ilke.baslik}>
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <ilke.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{ilke.baslik}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{ilke.aciklama}</p>
            </div>
          ))}
        </div>
      </Container>

      <CtaBanner />
    </>
  );
}
