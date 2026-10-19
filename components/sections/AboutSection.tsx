import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isletme } from "@/lib/data/isletme";

const maddeler = [
  "Tüm marka kombi ve klimalarda bakım, onarım ve montaj",
  "Orijinal veya muadil parça — seçim her zaman sizin",
  "Yapılan işin yazılı dökümü ve garanti belgesi",
  "Bölgeyi tanıyan, aynı gün ulaşabilen teknisyenler",
];

export function AboutSection() {
  const deneyimYili = new Date().getFullYear() - isletme.kurulusYili;

  return (
    <section className="overflow-hidden bg-surface py-20 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Görsel kolajı */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-4/5 w-4/5 overflow-hidden rounded-3xl shadow-2xl shadow-brand-950/15">
            <Image
              src="/images/teknisyen-atolye.jpg"
              alt="Teknisyenin atölyede pompa bağlantısını onarması"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-4/3 w-3/5 overflow-hidden rounded-3xl border-8 border-surface shadow-xl shadow-brand-950/15">
            <Image
              src="/images/akilli-termostat.jpg"
              alt="Duvara monte oda termostatının ayarlanması"
              fill
              sizes="(min-width: 1024px) 30vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="absolute top-8 right-4 rounded-2xl bg-brand-600 px-5 py-4 text-white shadow-xl shadow-brand-600/30 sm:right-10">
            <p className="font-display text-4xl leading-none font-extrabold">{deneyimYili}+</p>
            <p className="mt-1.5 text-xs font-medium text-white/85">yıllık deneyim</p>
          </div>
        </div>

        <div>
          <SectionHeading
            etiket="Hakkımızda"
            baslik="Kaliteli ve Güvenilir Teknik Servis"
            aciklama={`${isletme.ad} olarak ${isletme.kurulusYili} yılından bu yana İstanbul'da kombi ve klima servisi veriyoruz. Önceliğimiz; arızayı doğru tespit etmek, fiyatı baştan net söylemek ve işi ilk seferde kalıcı olarak çözmek.`}
          />

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {maddeler.map((m) => (
              <li key={m} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-slate-700">{m}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/hakkimizda"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-950"
          >
            Bizi Daha Yakından Tanıyın
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
