import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { okumaSuresi, type BlogYazi, type BlogKategori } from "@/lib/data/blog";
import { tarihYaz } from "@/lib/tarih";
import { cn } from "@/lib/utils";

export function BlogKart({
  yazi,
  kategori,
  className,
  oncelikli = false,
}: {
  yazi: BlogYazi;
  kategori?: BlogKategori;
  className?: string;
  oncelikli?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-shadow hover:shadow-xl hover:shadow-slate-900/5",
        className,
      )}
    >
      <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
        <Image
          src={yazi.gorsel.src}
          alt={yazi.gorsel.alt}
          fill
          priority={oncelikli}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {kategori && (
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-700 shadow-sm backdrop-blur">
            {kategori.ad}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            <time dateTime={yazi.yayinTarihi}>{tarihYaz(yazi.yayinTarihi)}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {okumaSuresi(yazi)} dk okuma
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg leading-snug font-bold text-slate-900 group-hover:text-brand-700">
          {/* Kartın tamamı tıklanabilir: link alanı ::after ile kartı kaplar */}
          <Link href={`/blog/${yazi.slug}`} className="after:absolute after:inset-0">
            {yazi.baslik}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{yazi.ozet}</p>
        <span className="mt-auto pt-5 text-sm font-semibold text-brand-600">Devamını oku →</span>
      </div>
    </article>
  );
}
