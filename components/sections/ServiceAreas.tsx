import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIlceler } from "@/lib/data/konumlar";
import { cn } from "@/lib/utils";

export async function ServiceAreas() {
  const ilceler = await getIlceler();
  const ayniGunSayisi = ilceler.filter((k) => !k.planliServis).length;

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            etiket="Hizmet Bölgeleri"
            baslik="Nerelerde Hizmet Veriyoruz?"
            aciklama={`İstanbul Avrupa Yakası'nın ${ilceler.length} ilçesinin tamamında kombi ve klima servisi veriyoruz. İlçenizi seçerek bölgenize özel servis sayfasına ulaşabilirsiniz.`}
          />

          <ul className="mt-8 space-y-3 rounded-3xl bg-brand-50 p-5 text-sm text-slate-700 ring-1 ring-brand-100">
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-emerald-500" />
              <span>
                <strong className="font-semibold text-slate-900">{ayniGunSayisi} ilçede</strong>{" "}
                genellikle aynı gün servis
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-amber-500" />
              <span>
                <strong className="font-semibold text-slate-900">
                  {ilceler.length - ayniGunSayisi} uzak ilçede
                </strong>{" "}
                randevulu servis
              </span>
            </li>
          </ul>

          <Link
            href="/hizmet-bolgeleri"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-950"
          >
            Bölgelere göre tüm hizmetler
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-2.5 self-start sm:grid-cols-3 lg:col-span-8">
          {ilceler.map((k) => (
            <li key={k.slug}>
              <Link
                href={`/kombi-servisi/${k.slug}`}
                title={`${k.ad} Kombi ve Klima Servisi`}
                className="group flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-950/5"
              >
                <MapPin
                  className="size-4 shrink-0 text-brand-600 transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate font-display text-sm font-semibold text-slate-800 group-hover:text-brand-700">
                  {k.ad}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    k.planliServis ? "bg-amber-500" : "bg-emerald-500",
                  )}
                />
                <span className="sr-only">
                  {k.planliServis ? "(randevulu servis)" : "(aynı gün servis)"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
