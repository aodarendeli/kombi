import { cn } from "@/lib/utils";

/**
 * EFL logo işareti: yatay çubuklardan kurulu "E" monogramı (petek dilimleri /
 * klima ızgarası) + kombiyi temsil eden alev. Saf SVG olduğu için hem sayfada
 * hem de `ImageResponse` (favicon, OG, logo.png) içinde aynen kullanılır.
 */
export function LogoMark({
  size = 40,
  className,
  gradientId = "efl-bg",
}: {
  size?: number;
  className?: string;
  /** Aynı sayfada birden fazla logo varsa benzersiz olmalı */
  gradientId?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ef2a1c" />
          <stop offset="1" stopColor="#a30600" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradientId})`} />
      <rect x="11" y="11" width="6" height="26" rx="3" fill="#fff" />
      <rect x="11" y="11" width="23" height="6" rx="3" fill="#fff" />
      <rect x="11" y="21" width="14" height="6" rx="3" fill="#fff" />
      <rect x="11" y="31" width="23" height="6" rx="3" fill="#fff" />
      <path
        d="M33.6 18.6c2.9 2.6 4.4 5 4.4 7.3a4.9 4.9 0 0 1-9.8 0c0-1.6.7-3 1.9-4.3.2 1.3.9 2.2 1.9 2.6-.3-2.1.3-4 1.6-5.6Z"
        fill="#ffd9b8"
      />
    </svg>
  );
}

export function Logo({
  tone = "light",
  className,
  gradientId,
}: {
  gradientId?: string;
  /** light: açık zemin (header), dark: koyu zemin (footer) */
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark size={42} gradientId={gradientId} className="shrink-0 drop-shadow-[0_6px_14px_rgba(202,7,0,0.28)]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] font-extrabold tracking-tight",
            dark ? "text-white" : "text-brand-950",
          )}
        >
          EFL
        </span>
        <span
          className={cn(
            "mt-1 text-[10.5px] font-bold tracking-[0.2em] uppercase",
            dark ? "text-brand-400" : "text-brand-600",
          )}
        >
          Teknik Servis
        </span>
      </span>
    </span>
  );
}
