import { cn } from "@/lib/utils";

/** EFL işareti: ev çatısı altında ısıtma alevi ve soğutma kar tanesi. */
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
      <rect width="48" height="48" rx="14" fill={`url(#${gradientId})`} />
      <path d="m7.5 22.5 15-12 8 6.4 4-3.2 6 4.8" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 21.5v16h26v-16" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 37.5V27h8v10.5" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M17.6 29.7c-2-2.3-2-4.8.1-7.1 1.3-1.5 1.8-2.6 1.5-4.2 3.3 2.1 4.7 4.3 4.3 6.6-.2 1.4-1 2.4-2.3 3.2" fill="#ffb35c" stroke="#fff1dc" strokeWidth="1.1" strokeLinejoin="round" />
      <g stroke="#ffe2dc" strokeWidth="1.45" strokeLinecap="round">
        <path d="M31.6 25.8v8.5M27.9 27.9l7.4 4.3M35.3 27.9l-7.4 4.3" />
        <path d="m31.6 25.8-1.2 1.3m1.2-1.3 1.2 1.3m-1.2 8.5-1.2-1.3m1.2 1.3 1.2-1.3M27.9 27.9l1.7.1m-1.7-.1.5 1.6m6.9 2.6-1.7-.1m1.7.1-.5-1.6m.5-2.6-1.7.1m1.7-.1-.5 1.6m-6.9 2.6 1.7-.1m-1.7.1.5-1.6" />
      </g>
    </svg>
  );
}

/**
 * Yatay logonun işareti: ev çatısı + baca, içinde iki alev (kombi), kar tanesi
 * (klima) ve hepsini saran kavis. Header/footer'da kullanılır; küçük kare
 * ikonlarda (favicon, OG) okunaklı kalması için `LogoMark` rozeti kullanılır.
 * Kaynak tasarım: Masaüstü/EFL-Logo/efl-isaret.svg
 */
export function LogoIsaret({
  height = 48,
  tone = "light",
  idOnek = "efl-isaret",
  className,
}: {
  height?: number;
  /** light: ev ve kar tanesi bordo, dark: beyaz (koyu zemin) */
  tone?: "light" | "dark";
  /** Aynı sayfada birden fazla logo varsa gradient id'leri çakışmasın */
  idOnek?: string;
  className?: string;
}) {
  const cizgi = tone === "dark" ? "#ffffff" : "#2b161b";
  const alev = `${idOnek}-alev`;
  const kavis = `${idOnek}-kavis`;
  const kavis2 = `${idOnek}-kavis2`;
  const kol = (
    <>
      <path d="M0 -16 V16" />
      <path d="M-5 -12 L0 -7 L5 -12" />
      <path d="M-5 12 L0 7 L5 12" />
    </>
  );

  return (
    <svg
      height={height}
      width={Math.round((height * 222) / 144)}
      viewBox="2 16 222 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={alev} x1="0" y1="1" x2="0.3" y2="0">
          <stop offset="0" stopColor="#a30600" />
          <stop offset="0.55" stopColor="#ef2a1c" />
          <stop offset="1" stopColor="#ff9a3c" />
        </linearGradient>
        <linearGradient id={kavis} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a2e" />
          <stop offset="0.45" stopColor="#ef2a1c" />
          <stop offset="1" stopColor="#a30600" />
        </linearGradient>
        <linearGradient id={kavis2} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ca0700" />
          <stop offset="1" stopColor="#6e0f0a" />
        </linearGradient>
      </defs>
      <path d="M14 112 C 34 162, 160 166, 220 58 C 176 136, 58 152, 14 112 Z" fill={`url(#${kavis})`} />
      <path d="M8 120 C 2 98, 22 84, 46 78 C 28 88, 16 102, 8 120 Z" fill={`url(#${kavis2})`} />
      <path d="M42 80 L110 26 L178 80" stroke={cizgi} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M146 51 V30" stroke={cizgi} strokeWidth="13" strokeLinecap="round" />
      <path d="M60 78 V128 H82" stroke={cizgi} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M86 132 C 64 120, 66 96, 82 80 C 94 68, 97 54, 92 40 C 113 54, 121 78, 110 98 C 106 106, 107 116, 113 123 C 105 130, 95 134, 86 132 Z"
        fill={`url(#${alev})`}
      />
      <path
        d="M114 132 C 101 124, 101 108, 111 98 C 119 90, 121 80, 119 70 C 134 81, 140 100, 132 116 C 128 124, 122 130, 114 132 Z"
        fill={`url(#${alev})`}
      />
      <g transform="translate(156 97)" stroke={cizgi} strokeWidth="3.4" strokeLinecap="round">
        <g>{kol}</g>
        <g transform="rotate(60)">{kol}</g>
        <g transform="rotate(120)">{kol}</g>
      </g>
    </svg>
  );
}

export function Logo({
  tone = "light",
  className,
  gradientId,
}: {
  /** Aynı sayfada birden fazla logo varsa benzersiz olmalı (gradient id öneki) */
  gradientId?: string;
  /** light: açık zemin (header), dark: koyu zemin (footer) */
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <span className={cn("flex items-center gap-1.5", className)}>
      <LogoIsaret
        tone={tone}
        idOnek={gradientId ?? "efl-isaret"}
        className="h-11 w-auto shrink-0 lg:h-[52px]"
      />
      {/* Şeffaf PNG logodaki gibi eğik yazı (Poppins'in italiği yüklü değil, skew ile) */}
      <span className="flex -skew-x-[11deg] flex-col leading-none">
        <span className="font-display bg-linear-to-b from-[#ef2a1c] via-brand-600 to-[#8f0500] bg-clip-text text-[1.75rem] font-extrabold tracking-[-0.03em] text-transparent lg:text-[2rem]">
          EFL
        </span>
        <span
          className={cn(
            "font-display mt-0.5 text-[10.5px] font-extrabold tracking-[0.14em] uppercase lg:text-[11.5px]",
            dark ? "text-white" : "text-brand-900",
          )}
        >
          Teknik Servis
        </span>
      </span>
    </span>
  );
}
