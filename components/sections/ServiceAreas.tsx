import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getKonumlar } from "@/lib/data/konumlar";

export async function ServiceAreas() {
  const konumlar = await getKonumlar();
  const oncelikliKonumlar = konumlar.filter((k) => k.tip !== "sehir" && k.oncelik);

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            etiket="Hizmet Bölgeleri"
            baslik="Nerelerde Hizmet Veriyoruz?"
            aciklama="İstanbul Avrupa Yakası'nda öncelikli olarak aşağıdaki bölgelerde yoğun ve aynı gün servis veriyoruz. Kapsama alanımız düzenli olarak genişliyor."
          />
          <div className="mt-8 flex items-center gap-4 rounded-3xl bg-brand-50 p-5 ring-1 ring-brand-100">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <MapPin className="size-6" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-slate-700">
              Bölgeniz listede yok mu? Arayın; yakın ilçelere de planlı servis
              veriyoruz.
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2 lg:col-span-7">
          {oncelikliKonumlar.map((k) => (
            <li key={k.slug}>
              <Link
                href={`/kombi-servisi/${k.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-950/5"
              >
                <span className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>
                    <span className="block font-display text-sm font-semibold text-slate-900">
                      {k.ad}
                    </span>
                    <span className="block text-xs text-slate-500">Kombi ve klima servisi</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-slate-300 transition-colors group-hover:text-brand-600"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
