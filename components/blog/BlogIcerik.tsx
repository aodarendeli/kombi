import { Info, TriangleAlert } from "lucide-react";
import { ZenginMetin } from "@/components/blog/ZenginMetin";
import { baslikId, type BlogBlok } from "@/lib/data/blog";
import { cn } from "@/lib/utils";

export function BlogIcerik({ bloklar }: { bloklar: BlogBlok[] }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-relaxed text-slate-700">
      {bloklar.map((b, i) => {
        switch (b.tip) {
          case "p":
            return (
              <p key={i}>
                <ZenginMetin metin={b.metin} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={baslikId(b.metin)}
                className="scroll-mt-28 pt-6 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]"
              >
                {b.metin}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 font-display text-lg font-bold text-slate-900">
                {b.metin}
              </h3>
            );
          case "liste": {
            const Etiket = b.sirali ? "ol" : "ul";
            return (
              <Etiket
                key={i}
                className={cn(
                  "space-y-2.5 pl-6 marker:font-semibold marker:text-brand-600",
                  b.sirali ? "list-decimal" : "list-disc",
                )}
              >
                {b.maddeler.map((m, j) => (
                  <li key={j} className="pl-1">
                    <ZenginMetin metin={m} />
                  </li>
                ))}
              </Etiket>
            );
          }
          case "not": {
            const uyari = b.ton === "uyari";
            const Icon = uyari ? TriangleAlert : Info;
            return (
              <aside
                key={i}
                className={cn(
                  "flex gap-3 rounded-2xl p-5 text-base ring-1",
                  uyari
                    ? "bg-amber-50 text-amber-950 ring-amber-200"
                    : "bg-sky-50 text-sky-950 ring-sky-200",
                )}
              >
                <Icon
                  className={cn("mt-0.5 size-5 shrink-0", uyari ? "text-amber-600" : "text-sky-600")}
                  aria-hidden="true"
                />
                <p>
                  <ZenginMetin metin={b.metin} />
                </p>
              </aside>
            );
          }
        }
      })}
    </div>
  );
}
