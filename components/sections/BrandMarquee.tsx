import { Container } from "@/components/ui/Container";

// Marka adları yalnızca metin olarak kullanılır (logo yok) ve "servis verdiğimiz
// markalar" bağlamındadır — "yetkili servis" iddiası taşımaz.
const markalar = [
  "Vaillant",
  "Bosch",
  "Baymak",
  "Demirdöküm",
  "Buderus",
  "Ferroli",
  "ECA",
  "Arçelik",
  "Daikin",
  "Mitsubishi Electric",
  "Samsung",
  "LG",
  "Vestel",
  "Airfel",
];

export function BrandMarquee() {
  return (
    <section aria-labelledby="markalar-baslik" className="border-y border-slate-200/80 bg-white py-10">
      <Container>
        <h2
          id="markalar-baslik"
          className="text-center text-xs font-bold tracking-[0.14em] text-slate-500 uppercase"
        >
          Servis verdiğimiz başlıca markalar
        </h2>
      </Container>
      <div className="relative mt-6 overflow-hidden mask-x-from-85% mask-x-to-100%">
        <ul className="flex w-max animate-marquee gap-14 pr-14 hover:[animation-play-state:paused]">
          {[...markalar, ...markalar].map((m, i) => (
            <li
              key={`${m}-${i}`}
              aria-hidden={i >= markalar.length}
              className="font-display text-2xl font-bold whitespace-nowrap text-slate-300 transition-colors hover:text-brand-600"
            >
              {m}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
