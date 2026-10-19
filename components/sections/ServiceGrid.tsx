import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHizmetler } from "@/lib/data/hizmetler";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { cn } from "@/lib/utils";

export async function ServiceGrid() {
  const hizmetler = await getHizmetler();

  return (
    <section id="hizmetler" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            etiket="Hizmetlerimiz"
            baslik="Kombi ve Klima İçin Uçtan Uca Teknik Servis"
            aciklama="Bakımdan arıza onarımına, montajdan gaz dolumuna kadar tüm marka kombi ve klimalar için yerinde servis veriyoruz."
          />
          <Link
            href="/hizmetler"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Tüm hizmetleri gör
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Bento ızgara: ilk kart (ana hizmet) masaüstünde iki satır kaplar */}
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {hizmetler.map((h, i) => {
            const Icon = hizmetIkonu(h);
            const buyuk = i === 0;
            return (
              <li key={h.slug} className={cn(buyuk && "sm:col-span-2 lg:col-span-1 lg:row-span-2")}>
                <Link
                  href={`/hizmetler/${h.slug}`}
                  className={cn(
                    "group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-brand-950 p-6 text-white sm:p-7",
                    buyuk ? "min-h-96 lg:min-h-full" : "min-h-72",
                  )}
                >
                  <Image
                    src={h.gorsel.src}
                    alt={h.gorsel.alt}
                    fill
                    sizes={buyuk ? "(min-width: 1024px) 33vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-brand-950 via-brand-950/70 to-brand-950/5 transition-colors"
                  />

                  <span className="absolute top-6 left-6 font-display text-sm font-bold text-white/60 sm:top-7 sm:left-7">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-colors group-hover:bg-brand-600 sm:top-6 sm:right-6">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>

                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-600 shadow-lg shadow-brand-600/30">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className={cn("mt-4 font-display font-bold", buyuk ? "text-2xl sm:text-3xl" : "text-xl")}>
                    {h.ad}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">{h.ozet}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
