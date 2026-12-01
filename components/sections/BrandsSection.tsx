import Link from "next/link";
import { ArrowRight, BadgeCheck, Flame, Snowflake, Info, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { getMarkaGruplari, type MarkaGrubu } from "@/lib/data/markalar";
import { isletme } from "@/lib/data/isletme";

const grupIkonu: Record<MarkaGrubu["kategori"], LucideIcon> = {
  kombi: Flame,
  klima: Snowflake,
};

const guvenceler = [
  "Eski ve yeni tüm model kombi ve klimalar",
  "Cihazınıza uygun, kaliteli yedek parça",
  "Her markada garantili işçilik",
];

export async function BrandsSection() {
  const gruplar = await getMarkaGruplari();

  return (
    <section id="markalar" className="py-20 sm:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            etiket="Markalar"
            baslik="Servis Verdiğimiz Başlıca Markalar"
            aciklama="Kombiniz ya da klimanız hangi marka olursa olsun, bakımını, arıza onarımını ve montajını aynı özenle yapıyoruz. Piyasadaki yaygın markaların cihazlarını iyi tanıyoruz."
          />

          <ul className="mt-7 space-y-3">
            {guvenceler.map((g) => (
              <li key={g} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <BadgeCheck className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-100 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <div>
              <p className="font-display text-sm font-bold text-brand-900">
                Markanızı listede göremediniz mi?
              </p>
              <p className="mt-1 text-sm leading-snug text-brand-900/70">
                Arayın, cihazınızın marka ve modelini söyleyin; hemen bilgi verelim.
              </p>
            </div>
            <PhoneLink className="shrink-0 justify-center" />
          </div>
        </div>

        <div className="space-y-5">
          {gruplar.map((grup) => {
            const Icon = grupIkonu[grup.kategori];
            return (
              <div
                key={grup.kategori}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-md shadow-brand-600/25">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {grup.baslik}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {grup.markalar.length + grup.digerMarkalar.length} marka
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/hizmetler/${grup.hizmetSlug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2 hover:text-brand-700"
                  >
                    {grup.kategori === "kombi" ? "Kombi servisi" : "Klima servisi"}
                    <ArrowRight className="size-4 transition-all" aria-hidden="true" />
                  </Link>
                </div>

                <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {grup.markalar.map((m) => (
                    <li
                      key={m}
                      className="flex h-14 items-center justify-center rounded-xl bg-surface px-2 text-center font-display text-[0.95rem] leading-tight font-bold text-slate-800 ring-1 ring-slate-200/70"
                    >
                      {m}
                    </li>
                  ))}
                </ul>

                {grup.digerMarkalar.length > 0 && (
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Servis verdiğimiz diğer markalar
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {grup.digerMarkalar.map((m) => (
                        <li
                          key={m}
                          className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}

          <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-slate-500">
            <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {isletme.ad} bağımsız bir özel teknik servistir; adı geçen markaların yetkili
            servisi değildir. Marka adları yalnızca servis verilen cihazları belirtmek için
            kullanılmıştır.
          </p>
        </div>
      </Container>
    </section>
  );
}
