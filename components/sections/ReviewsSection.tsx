import Link from "next/link";
import { Quote, BadgeCheck, FlaskConical } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewCarousel } from "@/components/ui/ReviewCarousel";
import { getYorumlar, getYorumOzeti } from "@/lib/data/yorumlar";
import { getKonumlar } from "@/lib/data/konumlar";
import { getHizmetler } from "@/lib/data/hizmetler";
import { isletme } from "@/lib/data/isletme";

const tarihFormati = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric" });

// Avatar renkleri: ada göre sabit (her render'da aynı kişiye aynı renk)
const avatarRenkleri = [
  "bg-brand-100 text-brand-700",
  "bg-amber-100 text-amber-800",
  "bg-emerald-100 text-emerald-800",
  "bg-sky-100 text-sky-800",
  "bg-violet-100 text-violet-800",
];

function basHarfler(ad: string) {
  return ad
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toLocaleUpperCase("tr");
}

function avatarRengi(ad: string) {
  const toplam = [...ad].reduce((t, c) => t + c.charCodeAt(0), 0);
  return avatarRenkleri[toplam % avatarRenkleri.length];
}

/**
 * Müşteri yorumları. Veri `lib/data/yorumlar.ts`'den (ileride backend) gelir;
 * gösterilecek yorum yoksa bölüm hiç render edilmez.
 *
 * Not: Bilerek Review/AggregateRating JSON-LD eklenmedi — Google, işletmenin
 * kendi sitesinde kendisi hakkında yayınladığı yorumlar için yıldızlı sonuç
 * göstermiyor ("self-serving reviews"); işaretlemek yarar değil risk getirir.
 */
export async function ReviewsSection() {
  const [yorumlar, ozet, konumlar, hizmetler] = await Promise.all([
    getYorumlar({ limit: 12 }),
    getYorumOzeti(),
    getKonumlar(),
    getHizmetler(),
  ]);
  if (yorumlar.length === 0 || !ozet) return null;

  const konumAdi = new Map(konumlar.map((k) => [k.slug, k.ad]));
  const hizmetAdi = new Map(hizmetler.map((h) => [h.slug, h.ad]));
  // const ornekVar = yorumlar.some((y) => y.ornek);

  return (
    <section className="overflow-hidden bg-surface py-20 sm:py-28">
      <Container>
        {/* {ornekVar && (
          <p className="mb-8 flex items-center gap-2 rounded-2xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <FlaskConical className="size-4 shrink-0" aria-hidden="true" />
            Geliştirme önizlemesi: bu yorumlar örnek veridir ve canlı sitede gösterilmez.
          </p>
        )} */}

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            etiket="Müşteri Yorumları"
            baslik="Müşterilerimiz Ne Diyor?"
            aciklama="Servis verdiğimiz ev ve iş yerlerinden gelen değerlendirmeler."
          />

          <div className="flex shrink-0 items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-slate-200/70">
            <p className="font-display text-5xl leading-none font-extrabold text-slate-900">
              {ozet.ortalama.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
            </p>
            <div>
              <StarRating puan={ozet.ortalama} boyut="lg" />
              <p className="mt-1.5 text-sm text-slate-500">{ozet.adet} değerlendirme</p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <ReviewCarousel etiket="Müşteri yorumları">
            {yorumlar.map((y) => (
              <li
                key={y.id}
                className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200/70 transition-shadow hover:shadow-xl hover:shadow-brand-950/5 sm:w-[60%] md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <figure className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <StarRating puan={y.puan} />
                    <Quote className="size-7 text-brand-100" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">
                    “{y.metin}”
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <span
                      aria-hidden="true"
                      className={`flex size-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${avatarRengi(y.ad)}`}
                    >
                      {basHarfler(y.ad)}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-semibold text-slate-900">
                        {y.ad}
                        {y.kaynak === "google" && (
                          <BadgeCheck className="size-4 text-sky-500" role="img" aria-label="Google yorumu" />
                        )}
                      </span>
                      <span className="block text-xs leading-relaxed text-slate-500">
                        {konumAdi.get(y.ilceSlug)} · {hizmetAdi.get(y.hizmetSlug)} ·{" "}
                        <time dateTime={y.tarih}>{tarihFormati.format(new Date(y.tarih))}</time>
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ReviewCarousel>
        </div>

        {isletme.googleIsletmeProfiliUrl && (
          <div className="mt-10 text-center">
            <Link
              href={isletme.googleIsletmeProfiliUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-950"
            >
              Google&apos;da yorum yazın
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
