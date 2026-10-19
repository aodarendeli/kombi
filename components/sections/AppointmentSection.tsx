import { Clock, ShieldCheck, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AppointmentForm } from "@/components/sections/AppointmentForm";
import { isletme } from "@/lib/data/isletme";
import { getHizmetler } from "@/lib/data/hizmetler";
import { getKonumlar } from "@/lib/data/konumlar";

const notlar = [
  { icon: Clock, metin: "Genellikle aynı gün içinde dönüş yapıyoruz" },
  { icon: ShieldCheck, metin: "Arıza tespiti ücretsiz, işçilik garantili" },
  { icon: PhoneCall, metin: "Acil durumlar için doğrudan arayabilirsiniz" },
];

export async function AppointmentSection() {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);

  return (
    <section id="randevu" className="relative overflow-hidden bg-brand-950 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-accent-500/10 blur-3xl"
      />

      <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/80 uppercase">
            Randevu Talebi
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            Size Uygun Zamanda Gelelim
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Formu doldurun, talebiniz WhatsApp üzerinden ekibimize iletilsin.
            Detayları netleştirip size en uygun randevu saatini birlikte
            belirleyelim.
          </p>

          <ul className="mt-8 space-y-4">
            {notlar.map((n) => (
              <li key={n.metin} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent-500">
                  <n.icon className="size-4" aria-hidden="true" />
                </span>
                <span className="mt-1.5 text-sm text-slate-200">{n.metin}</span>
              </li>
            ))}
          </ul>

          <a
            href={`tel:${isletme.telefonHref}`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent-500"
          >
            <PhoneCall className="size-4" aria-hidden="true" />
            veya hemen arayın: {isletme.telefonGorunen}
          </a>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8 lg:col-span-3">
          <AppointmentForm hizmetler={hizmetler} konumlar={konumlar} />
        </div>
      </Container>
    </section>
  );
}
