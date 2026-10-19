import Link from "next/link";
import { Clock, MapPin, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { PhoneLink } from "@/components/layout/PhoneLink";
import { isletme } from "@/lib/data/isletme";
import { getHizmetler } from "@/lib/data/hizmetler";

function TopBar() {
  return (
    <div className="hidden bg-brand-950 text-xs text-white/70 md:block">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-brand-400" aria-hidden="true" />
            {isletme.calismaSaatleri.metin}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-brand-400" aria-hidden="true" />
            {isletme.adres.il} Avrupa Yakası
          </span>
        </div>
        <a
          href={`mailto:${isletme.eposta}`}
          className="flex items-center gap-1.5 transition-colors hover:text-white"
        >
          <Mail className="size-3.5 text-brand-400" aria-hidden="true" />
          {isletme.eposta}
        </a>
      </Container>
    </div>
  );
}

export async function Header() {
  const hizmetler = await getHizmetler();

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md supports-backdrop-filter:bg-white/80">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" aria-label={`${isletme.ad} – Anasayfa`}>
            <Logo />
          </Link>

          <DesktopNav hizmetler={hizmetler} />

          <div className="flex items-center gap-2">
            {/* Mobilde sol alttaki yüzen arama butonu bu işi görüyor */}
            <div className="hidden sm:block">
              <PhoneLink />
            </div>
            <MobileMenu hizmetler={hizmetler} />
          </div>
        </Container>
      </header>
    </>
  );
}
