"use client";

import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ChevronDown,
  ArrowRight,
  Flame,
  Snowflake,
  Phone,
  MapPin,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import type { Hizmet } from "@/lib/data/hizmetler";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";
import { isletme } from "@/lib/data/isletme";

const kategoriler: { key: Hizmet["kategori"]; baslik: string; icon: LucideIcon }[] = [
  { key: "kombi", baslik: "Kombi & Isıtma", icon: Flame },
  { key: "klima", baslik: "Klima & Soğutma", icon: Snowflake },
];

const linkSinifi =
  "block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-700";

export function DesktopNav({ hizmetler }: { hizmetler: Hizmet[] }) {
  return (
    <NavigationMenu.Root className="relative hidden lg:block" delayDuration={80}>
      <NavigationMenu.List className="flex items-center gap-1">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="group flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-700 data-[state=open]:bg-brand-50 data-[state=open]:text-brand-700">
            Hizmetler
            <ChevronDown
              className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </NavigationMenu.Trigger>

          <NavigationMenu.Content className="w-190">
            <div className="grid grid-cols-[1fr_1fr_15rem]">
              {/* Kategoriler */}
              {kategoriler.map((kat) => (
                <div key={kat.key} className="p-5">
                  <p className="flex items-center gap-2 px-3 text-xs font-bold tracking-[0.12em] text-slate-400 uppercase">
                    <kat.icon className="size-3.5 text-brand-500" aria-hidden="true" />
                    {kat.baslik}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {hizmetler
                      .filter((h) => h.kategori === kat.key)
                      .map((h) => {
                        const Icon = hizmetIkonu(h);
                        return (
                          <li key={h.slug}>
                            <NavigationMenu.Link asChild>
                              <Link
                                href={`/hizmetler/${h.slug}`}
                                className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50 focus-visible:bg-brand-50 focus-visible:outline-none"
                              >
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover/item:bg-brand-600 group-hover/item:text-white group-hover/item:ring-brand-600">
                                  <Icon className="size-5" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-slate-900 group-hover/item:text-brand-700">
                                    {h.ad}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                    {h.kisaOzet}
                                  </span>
                                </span>
                              </Link>
                            </NavigationMenu.Link>
                          </li>
                        );
                      })}
                  </ul>

                  {kat.key === "kombi" && (
                    <NavigationMenu.Link asChild>
                      <Link
                        href="/iletisim"
                        className="mt-3 block rounded-xl bg-amber-50 p-3.5 ring-1 ring-amber-200/70 transition-colors hover:bg-amber-100/70"
                      >
                        <span className="block text-xs font-bold text-amber-900">
                          Kış öncesi bakım zamanı
                        </span>
                        <span className="mt-1 block text-xs leading-snug text-amber-900/75">
                          Yıllık kombi bakımı arızaları önler, gaz faturasını düşürür.
                        </span>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-900">
                          Randevu al
                          <ArrowRight className="size-3" aria-hidden="true" />
                        </span>
                      </Link>
                    </NavigationMenu.Link>
                  )}
                </div>
              ))}

              {/* Acil iletişim paneli */}
              <div className="flex flex-col bg-brand-950 p-5 text-white">
                <p className="font-display text-base font-bold">Acil arıza mı var?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Hemen arayın, arıza tespiti ücretsiz. {isletme.calismaSaatleri.metin}.
                </p>
                <a
                  href={`tel:${isletme.telefonHref}`}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-brand-500"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {isletme.telefonGorunen}
                </a>
                <a
                  href={`https://wa.me/${isletme.whatsappNumara}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white/85 ring-1 ring-white/20 transition-colors hover:bg-white/10"
                >
                  WhatsApp&apos;tan yazın
                </a>
              </div>
            </div>

            {/* Alt kısayollar */}
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-surface px-8 py-3.5">
              <NavigationMenu.Link asChild>
                <Link
                  href="/hizmetler"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-700"
                >
                  <LayoutGrid className="size-4 text-brand-600" aria-hidden="true" />
                  Tüm hizmetleri inceleyin
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </NavigationMenu.Link>
              <NavigationMenu.Link asChild>
                <Link
                  href="/hizmet-bolgeleri"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-700"
                >
                  <MapPin className="size-4 text-brand-600" aria-hidden="true" />
                  Bölgenizi seçin
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </NavigationMenu.Link>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link href="/hizmet-bolgeleri" className={linkSinifi}>
              Bölgeler
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link href="/hakkimizda" className={linkSinifi}>
              Hakkımızda
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link href="/iletisim" className={linkSinifi}>
              İletişim
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      {/* Panel menü çubuğunun ortasına hizalı açılır; boyutunu Radix içeriğe göre belirler */}
      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
        <NavigationMenu.Viewport className="nav-viewport relative h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) origin-top overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 shadow-brand-950/15 ring-slate-200/80 data-[state=closed]:animate-[menu-out_120ms_ease-in] data-[state=open]:animate-[menu-in_160ms_ease-out]" />
      </div>
    </NavigationMenu.Root>
  );
}
