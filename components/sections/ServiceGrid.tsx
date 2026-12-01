import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHizmetler } from "@/lib/data/hizmetler";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { cn } from "@/lib/utils";

export async function ServiceGrid() {
  const tumHizmetler = await getHizmetler();
  // Alt hizmetler (gaz dolumu, montaj) ayrı kart değil; ana hizmet kartında kapsam olarak listelenir
  const hizmetler = tumHizmetler.filter((h) => !h.ustHizmet);
  const altHizmetler = (slug: string) => tumHizmetler.filter((h) => h.ustHizmet === slug);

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

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hizmetler.map((h, i) => {
            const Icon = hizmetIkonu(h);
            const buyuk = i === 0 && hizmetler.length % 2 === 1;
            const kapsam = altHizmetler(h.slug);
            return (
              <li key={h.slug} className={cn(buyuk && "sm:col-span-2 lg:col-span-1")}>
                <Link
                  href={`/hizmetler/${h.slug}`}
                  className={cn(
                    "group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-brand-950 p-6 text-white sm:p-7",
                    "min-h-96 lg:min-h-112",
                  )}
                >
                  <Image
                    src={h.gorsel.src}
                    alt={h.gorsel.alt}
                    fill
                    sizes={buyuk ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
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
                  <h3 className="mt-4 font-display text-2xl font-bold">
                    {h.ad}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">{h.ozet}</p>
                  {kapsam.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${h.ad} kapsamında`}>
                      {kapsam.map((alt) => (
                        <li
                          key={alt.slug}
                          className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur-md"
                        >
                          <Check className="size-3 text-brand-300" aria-hidden="true" />
                          {alt.ad}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
