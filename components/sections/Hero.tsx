import Image from "next/image";
import { CheckCircle2, CalendarCheck, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { isletme } from "@/lib/data/isletme";

const oneCikanlar = [
  "Aynı gün yerinde servis",
  "Ücretsiz arıza tespiti",
  "Garantili işçilik",
];

export function Hero({
  baslik,
  aciklama,
}: {
  baslik: string;
  aciklama: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      {/* LCP görseli: priority + sizes ile erken ve doğru boyutta yüklenir */}
      <Image
        src="/images/kombi-bakim-teknik-servis.jpg"
        alt="Teknik servis uzmanının kombi pompasını ve kontrol panelini kontrol etmesi"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-brand-950 via-brand-950/85 to-brand-950/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-brand-950/70 to-transparent"
      />

      <Container className="grid grid-cols-1 items-end gap-12 pt-20 pb-36 sm:pt-28 lg:grid-cols-12 lg:pt-32 lg:pb-44">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {isletme.adres.il} · {isletme.calismaSaatleri.metin}
          </span>

          <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            {baslik}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
            {aciklama}
          </p>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {oneCikanlar.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-white">
                <CheckCircle2 className="size-4 text-brand-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PhoneLink className="px-6 py-3.5 text-base shadow-xl shadow-brand-600/30" />
            <a
              href="#randevu"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <CalendarCheck className="size-4" aria-hidden="true" />
              Servis Çağır
            </a>
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 text-white shadow-2xl shadow-black/30 backdrop-blur-xl">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-600 shadow-lg shadow-brand-600/30">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-semibold leading-snug">
              Önce ücretsiz tespit, sonra onayınızla net fiyat.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Teknisyenimiz arızayı yerinde inceler; onayınız olmadan hiçbir
              parça değişmez.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
              <div>
                <p className="font-display text-2xl font-extrabold">
                  {new Date().getFullYear() - isletme.kurulusYili}+ yıl
                </p>
                <p className="mt-0.5 text-xs text-white/60">sahada deneyim</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold">
                  {isletme.calismaSaatleri.acilis}–{isletme.calismaSaatleri.kapanis}
                </p>
                <p className="mt-0.5 text-xs text-white/60">her gün açığız</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
