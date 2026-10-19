"use client";

import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { ChevronDown } from "lucide-react";
import type { Hizmet } from "@/lib/data/hizmetler";
import { hizmetIkonu } from "@/lib/ui/hizmet-ikon";

const kategoriler = [
  { key: "kombi" as const, baslik: "Kombi Hizmetleri" },
  { key: "klima" as const, baslik: "Klima Hizmetleri" },
];

export function DesktopNav({ hizmetler }: { hizmetler: Hizmet[] }) {
  return (
    <NavigationMenu.Root className="relative hidden lg:block">
      <NavigationMenu.List className="flex items-center gap-1">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-700 data-[state=open]:bg-slate-100">
            Hizmetler
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="absolute left-0 top-full w-130 rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="grid grid-cols-2 gap-6">
              {kategoriler.map((kat) => (
                <div key={kat.key}>
                  <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    {kat.baslik}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {hizmetler
                      .filter((h) => h.kategori === kat.key)
                      .map((h) => {
                        const Icon = hizmetIkonu(h);
                        return (
                          <li key={h.slug}>
                            <Link
                              href={`/hizmetler/${h.slug}`}
                              className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                            >
                              <Icon className="size-4 shrink-0 text-brand-500" aria-hidden="true" />
                              {h.ad}
                            </Link>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <Link
                href="/hizmetler"
                className="text-sm font-semibold text-accent-600 hover:underline"
              >
                Tüm hizmetler ve bölgeler →
              </Link>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link
              href="/hakkimizda"
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-700"
            >
              Hakkımızda
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild>
            <Link
              href="/iletisim"
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-700"
            >
              İletişim
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
