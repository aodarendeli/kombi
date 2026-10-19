import { Clock, BadgeCheck, ShieldCheck, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const maddeler = [
  { icon: Clock, baslik: "Aynı Gün Servis", metin: "Bölgenize en yakın teknisyen" },
  { icon: Wallet, baslik: "Ücretsiz Tespit", metin: "Onayınız olmadan işlem yok" },
  { icon: ShieldCheck, baslik: "Garantili İşçilik", metin: "Parça ve işçilik garantisi" },
  { icon: BadgeCheck, baslik: "Tüm Markalar", metin: "Kombi ve klimada uzman ekip" },
];

/** Hero'nun alt kenarına binen güven kartları — hero'dan hemen sonra kullanılır. */
export function TrustStrip() {
  return (
    <div className="relative z-10 -mt-20 lg:-mt-24">
      <Container>
        <ul className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-brand-950/10 ring-1 ring-slate-200/70 lg:grid-cols-4">
          {maddeler.map((m, i) => (
            <li
              key={m.baslik}
              className={cn(
                "flex flex-col gap-3 border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6",
                i % 2 === 1 && "border-l",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <m.icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 sm:text-base">
                  {m.baslik}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{m.metin}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
