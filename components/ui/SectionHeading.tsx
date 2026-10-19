import { cn } from "@/lib/utils";

export function SectionHeading({
  etiket,
  baslik,
  aciklama,
  align = "left",
  tone = "light",
  className,
}: {
  etiket: string;
  baslik: string;
  aciklama?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase",
          dark ? "text-brand-400" : "text-brand-600",
        )}
      >
        <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-current" />
        {etiket}
      </span>
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl",
          dark ? "text-white" : "text-slate-900",
        )}
      >
        {baslik}
      </h2>
      {aciklama && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-pretty",
            dark ? "text-white/70" : "text-slate-600",
          )}
        >
          {aciklama}
        </p>
      )}
    </div>
  );
}
