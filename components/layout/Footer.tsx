import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { getHizmetler } from "@/lib/data/hizmetler";
import { getKonumlar } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";

export async function Footer() {
  const [hizmetler, konumlar] = await Promise.all([getHizmetler(), getKonumlar()]);
  const oncelikliKonumlar = konumlar.filter((k) => k.tip !== "sehir" && k.oncelik);

  return (
    <footer className="bg-brand-950 pb-28 text-white/65">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label={`${isletme.ad} – Anasayfa`} className="inline-flex">
            <Logo tone="dark" gradientId="efl-bg-footer" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            İstanbul genelinde kombi ve klima teknik servis hizmeti. Aynı gün
            yerinde müdahale, garantili işçilik.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={`tel:${isletme.telefonHref}`} className="hover:text-white">
                {isletme.telefonGorunen}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <a href={`mailto:${isletme.eposta}`} className="hover:text-white">
                {isletme.eposta}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <span>
                {isletme.adres.acikAdres}, {isletme.adres.ilce}/{isletme.adres.il}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
              <span>{isletme.calismaSaatleri.metin}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-white uppercase">Hizmetler</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {hizmetler.map((h) => (
              <li key={h.slug}>
                <Link href={`/hizmetler/${h.slug}`} className="hover:text-white">
                  {h.ad}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/hizmetler" className="font-medium text-brand-400 hover:text-brand-300">
                Tüm hizmetler
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-white uppercase">Kombi Servisi Bölgeleri</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {oncelikliKonumlar.map((k) => (
              <li key={k.slug}>
                <Link href={`/kombi-servisi/${k.slug}`} className="hover:text-white">
                  {k.ad} Kombi Servisi
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-white uppercase">Klima Servisi Bölgeleri</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {oncelikliKonumlar.map((k) => (
              <li key={k.slug}>
                <Link href={`/klima-servisi/${k.slug}`} className="hover:text-white">
                  {k.ad} Klima Servisi
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm">
            <li>
              <Link href="/hakkimizda" className="hover:text-white">
                Hakkımızda
              </Link>
            </li>
            <li>
              <Link href="/iletisim" className="hover:text-white">
                İletişim
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <Container>
        <div className="border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} {isletme.ad}. Tüm hakları saklıdır.
        </div>
      </Container>
    </footer>
  );
}
