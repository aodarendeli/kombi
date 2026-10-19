import { Phone } from "lucide-react";
import { isletme } from "@/lib/data/isletme";
import { cn } from "@/lib/utils";

const varyantlar = {
  solid: "bg-brand-600 text-white hover:bg-brand-700",
  ghost: "bg-white/10 text-white hover:bg-white/20",
  light: "bg-white text-brand-700 hover:bg-brand-50",
} as const;

export function PhoneLink({
  className,
  variant = "solid",
}: {
  className?: string;
  variant?: keyof typeof varyantlar;
}) {
  return (
    <a
      href={`tel:${isletme.telefonHref}`}
      aria-label={`Hemen arayın: ${isletme.telefonGorunen}`}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
        varyantlar[variant],
        className,
      )}
    >
      <Phone className="size-4" aria-hidden="true" />
      {isletme.telefonGorunen}
    </a>
  );
}
