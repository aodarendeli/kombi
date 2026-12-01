"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Phone } from "lucide-react";
import type { Hizmet } from "@/lib/data/hizmetler";
import { isletme } from "@/lib/data/isletme";

export function MobileMenu({ hizmetler }: { hizmetler: Hizmet[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Menüyü aç"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 lg:hidden" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-sm flex-col bg-white p-6 shadow-xl lg:hidden">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-lg font-bold text-brand-900">
              Menü
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Menüyü kapat"
                className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              Anasayfa
            </Link>
            <p className="mt-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Hizmetler
            </p>
            {hizmetler
              .filter((h) => !h.ustHizmet)
              .map((h) => {
                const altlar = hizmetler.filter((x) => x.ustHizmet === h.slug);
                return (
                  <div key={h.slug}>
                    <Link
                      href={`/hizmetler/${h.slug}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      {h.ad}
                    </Link>
                    {altlar.length > 0 && (
                      <ul className="mb-1 ml-5 border-l border-slate-200 pl-2">
                        {altlar.map((alt) => (
                          <li key={alt.slug}>
                            <Link
                              href={`/hizmetler/${alt.slug}`}
                              onClick={() => setOpen(false)}
                              className="block rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-brand-700"
                            >
                              {alt.ad}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            <Link
              href="/hizmet-bolgeleri"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              Hizmet Bölgeleri
            </Link>
            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              Blog
            </Link>
            <Link
              href="/hakkimizda"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              Hakkımızda
            </Link>
            <Link
              href="/iletisim"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100"
            >
              İletişim
            </Link>
          </nav>

          <a
            href={`tel:${isletme.telefonHref}`}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-accent-500 py-3 text-sm font-semibold text-white"
          >
            <Phone className="size-4" aria-hidden="true" />
            Hemen Ara — {isletme.telefonGorunen}
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
