import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 0–5 arası puanı yıldızlarla gösterir; ondalık puanlarda (ör. 4.8) son
 * yıldız kısmen doldurulur. Ekran okuyucu için puan metin olarak verilir.
 */
export function StarRating({
  puan,
  boyut = "sm",
  className,
}: {
  puan: number;
  boyut?: "sm" | "lg";
  className?: string;
}) {
  const yildizSinifi = boyut === "lg" ? "size-6" : "size-4";

  return (
    // relative: içerideki sr-only (position: absolute) metin bu kutuya bağlı kalsın;
    // aksi halde kaydırılan bir listede sayfanın dışına düşüp yatay taşma yaratır.
    <span className={cn("relative inline-flex items-center gap-0.5", className)}>
      <span className="sr-only">5 üzerinden {puan.toLocaleString("tr-TR")} puan</span>
      {Array.from({ length: 5 }).map((_, i) => {
        const doluluk = Math.max(0, Math.min(1, puan - i));
        return (
          <span key={i} aria-hidden="true" className="relative inline-flex">
            <Star className={cn(yildizSinifi, "fill-slate-200 text-slate-200")} />
            {doluluk > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${doluluk * 100}%` }}
              >
                <Star className={cn(yildizSinifi, "fill-amber-400 text-amber-400")} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
