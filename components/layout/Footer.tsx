import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { getAnaHizmetler } from "@/lib/data/hizmetler";
import { getIlceler } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";

const baslikSinifi = "font-display text-sm font-semibold tracking-wide text-white uppercase";

// Alt bant: her ilçenin bu iki ana hizmetin yerel sayfasına linki
const bolgeListeleri = [
  { hizmetSlug: "kombi-servisi", baslik: "Kombi Servisi Bölgeleri", ek: "Kombi Servisi" },
  { hizmetSlug: "klima-servisi", baslik: "Klima Servisi Bölgeleri", ek: "Klima Servisi" },
];

export async function Footer() {
  const [hizmetler, ilceler] = await Promise.all([getAnaHizmetler(), getIlceler()]);

  return (
    <footer className="bg-brand-950 pb-28 text-white/65">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Link href="/" aria-label={`${isletme.ad} – Anasayfa`} className="inline-flex">
            <Logo tone="dark" gradientId="efl-bg-footer" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
            İstanbul Avrupa Yakası&apos;nın {ilceler.length} ilçesinde kombi ve klima
            teknik servis hizmeti. Ücretsiz arıza tespiti, garantili işçilik.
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
          <p className={baslikSinifi}>Hizmetler</p>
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
          <p className={baslikSinifi}>Kurumsal</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/hizmet-bolgeleri" className="hover:text-white">
                Hizmet Bölgeleri
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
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
        <div className="grid grid-cols-1 gap-10 border-t border-white/10 py-12 lg:grid-cols-2 lg:gap-16">
          {bolgeListeleri.map((liste) => (
            <nav key={liste.hizmetSlug} aria-label={liste.baslik}>
              <p className={baslikSinifi}>{liste.baslik}</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                {ilceler.map((k) => (
                  <li key={k.slug}>
                    <Link
                      href={`/${liste.hizmetSlug}/${k.slug}`}
                      title={`${k.ad} ${liste.ek}`}
                      className="hover:text-white"
                    >
                      {k.ad}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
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
