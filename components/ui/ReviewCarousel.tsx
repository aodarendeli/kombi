"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Yatay kaydırmalı liste. Kartlar sunucuda render edilip `children` olarak
 * gelir; bu bileşen yalnızca kaydırma ve ok butonlarını yönetir.
 * Dokunmatik/trackpad ile kaydırma ve klavye (odaklanıp ← →) de çalışır.
 */
export function ReviewCarousel({
  children,
  etiket,
  ipucu = "Diğer yorumlar için kaydırın",
  oncekiEtiket = "Önceki yorumlar",
  sonrakiEtiket = "Sonraki yorumlar",
  ekBaglanti,
}: {
  children: React.ReactNode;
  etiket: string;
  ipucu?: string;
  oncekiEtiket?: string;
  sonrakiEtiket?: string;
  ekBaglanti?: React.ReactNode; // ok butonlarının yanında (örn. "Tümünü oku")
}) {
  const listeRef = useRef<HTMLUListElement>(null);
  const [basta, setBasta] = useState(true);
  const [sonda, setSonda] = useState(false);

  const durumuGuncelle = useCallback(() => {
    const el = listeRef.current;
    if (!el) return;
    setBasta(el.scrollLeft <= 4);
    setSonda(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = listeRef.current;
    if (!el) return;
    durumuGuncelle();
    el.addEventListener("scroll", durumuGuncelle, { passive: true });
    window.addEventListener("resize", durumuGuncelle);
    return () => {
      el.removeEventListener("scroll", durumuGuncelle);
      window.removeEventListener("resize", durumuGuncelle);
    };
  }, [durumuGuncelle]);

  const kaydir = (yon: -1 | 1) => {
    const el = listeRef.current;
    if (!el) return;
    const azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: yon * el.clientWidth * 0.9, behavior: azHareket ? "auto" : "smooth" });
  };

  const butonSinifi =
    "flex size-11 items-center justify-center rounded-full bg-white text-slate-700 ring-1 ring-slate-200 shadow-sm transition-all hover:bg-brand-600 hover:text-white hover:ring-brand-600 disabled:pointer-events-none disabled:opacity-40";

  return (
    <div>
      <ul
        ref={listeRef}
        tabIndex={0}
        aria-label={etiket}
        className="relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-4 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:gap-5 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-500">{ipucu}</p>
        <div className="flex items-center gap-2">
          {ekBaglanti}
          <button
            type="button"
            onClick={() => kaydir(-1)}
            disabled={basta}
            aria-label={oncekiEtiket}
            className={cn(butonSinifi)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => kaydir(1)}
            disabled={sonda}
            aria-label={sonrakiEtiket}
            className={cn(butonSinifi)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
