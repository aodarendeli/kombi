import Image from "next/image";
import { Clock, ShieldCheck, Wallet, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const maddeler = [
  {
    icon: Users,
    baslik: "Profesyonel Kadro",
    aciklama:
      "Kombi ve klima markalarının teknik yapısına hakim, bölgeyi iyi tanıyan deneyimli teknisyenlerle çalışıyoruz.",
  },
  {
    icon: Clock,
    baslik: "Hızlı Servis",
    aciklama:
      "Talebinizi aldıktan sonra en yakın teknisyeni yönlendiriyor, genellikle aynı gün içinde adresinize ulaşıyoruz.",
  },
  {
    icon: Wallet,
    baslik: "Şeffaf Fiyat",
    aciklama:
      "Arıza tespiti ücretsiz. Net fiyatı işlem öncesi paylaşır, onayınızı almadan hiçbir işleme başlamayız.",
  },
  {
    icon: ShieldCheck,
    baslik: "Garantili İşçilik",
    aciklama:
      "Yapılan onarım ve değişen parçalar garanti kapsamındadır; kullanılan malzemeyi açıkça belirtiriz.",
  },
];

export function WhyUs() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 py-20 sm:py-28">
      <Image
        src="/images/kazan-dairesi-tesisat.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-brand-950 via-brand-950/90 to-brand-900/80"
      />

      <Container>
        <SectionHeading
          tone="dark"
          etiket="Neden Biz?"
          baslik="Müşteri Memnuniyetini İşin Merkezine Koyuyoruz"
          aciklama="Bir servisi iyi yapan şey yalnızca tamir etmek değil; zamanında gelmek, dürüst fiyat vermek ve arkasında durmaktır."
        />

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {maddeler.map((m) => (
            <li
              key={m.baslik}
              className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-colors hover:border-brand-500/50 hover:bg-white/8"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30 transition-transform group-hover:-translate-y-0.5">
                <m.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold text-white">{m.baslik}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{m.aciklama}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
