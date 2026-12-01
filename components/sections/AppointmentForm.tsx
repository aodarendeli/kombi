"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import type { Hizmet } from "@/lib/data/hizmetler";
import type { Konum } from "@/lib/data/konumlar";
import { isletme } from "@/lib/data/isletme";

export function AppointmentForm({
  hizmetler,
  konumlar,
}: {
  hizmetler: Hizmet[];
  konumlar: Konum[];
}) {
  const [gonderildi, setGonderildi] = useState(false);
  // Tüm ilçeler, Türkçe alfabetik sırada (şehir kaydı "İstanbul" hariç)
  const ilceler = konumlar
    .filter((k) => k.tip === "ilce")
    .sort((a, b) => a.ad.localeCompare(b.ad, "tr"));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const ad = form.get("ad")?.toString().trim() ?? "";
    const telefon = form.get("telefon")?.toString().trim() ?? "";
    const hizmet = form.get("hizmet")?.toString() ?? "";
    const bolge = form.get("bolge")?.toString() ?? "";
    const tarih = form.get("tarih")?.toString().trim() ?? "";
    const notlar = form.get("notlar")?.toString().trim() ?? "";

    const satirlar = [
      "Merhaba, randevu talebim var:",
      `Ad Soyad: ${ad}`,
      `Telefon: ${telefon}`,
      hizmet && `Hizmet: ${hizmet}`,
      bolge && `Bölge: ${bolge}`,
      tarih && `Uygun Zaman: ${tarih}`,
      notlar && `Not: ${notlar}`,
    ].filter(Boolean);

    const mesaj = encodeURIComponent(satirlar.join("\n"));
    window.open(`https://wa.me/${isletme.whatsappNumara}?text=${mesaj}`, "_blank");
    setGonderildi(true);
  }

  if (gonderildi) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-10 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" aria-hidden="true" />
        <p className="text-lg font-semibold text-slate-900">Talebiniz WhatsApp&apos;a aktarıldı</p>
        <p className="max-w-sm text-sm text-slate-600">
          Açılan WhatsApp sohbetinden mesajı gönderdiğinizde ekibimiz en kısa
          sürede size dönüş yapacak. Acil durumlar için doğrudan{" "}
          <a href={`tel:${isletme.telefonHref}`} className="font-semibold text-brand-700 hover:underline">
            {isletme.telefonGorunen}
          </a>{" "}
          numarasını arayabilirsiniz.
        </p>
        <button
          type="button"
          onClick={() => setGonderildi(false)}
          className="mt-2 text-sm font-semibold text-brand-600 hover:underline"
        >
          Yeni talep oluştur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <label htmlFor="ad" className="mb-1.5 block text-sm font-medium text-slate-700">
          Ad Soyad
        </label>
        <input
          id="ad"
          name="ad"
          required
          type="text"
          placeholder="Adınız Soyadınız"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="telefon" className="mb-1.5 block text-sm font-medium text-slate-700">
          Telefon
        </label>
        <input
          id="telefon"
          name="telefon"
          required
          type="tel"
          placeholder="05xx xxx xx xx"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="hizmet" className="mb-1.5 block text-sm font-medium text-slate-700">
          Hizmet
        </label>
        <select
          id="hizmet"
          name="hizmet"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="" disabled>
            Hizmet seçin
          </option>
          {hizmetler.map((h) => (
            <option key={h.slug} value={h.ad}>
              {h.ad}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="bolge" className="mb-1.5 block text-sm font-medium text-slate-700">
          Bölge
        </label>
        <select
          id="bolge"
          name="bolge"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="" disabled>
            Bölge seçin
          </option>
          {ilceler.map((k) => (
            <option key={k.slug} value={k.ad}>
              {k.ad}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="tarih" className="mb-1.5 block text-sm font-medium text-slate-700">
          Uygun Zaman <span className="font-normal text-slate-400">(opsiyonel)</span>
        </label>
        <input
          id="tarih"
          name="tarih"
          type="text"
          placeholder="Örn. Bugün öğleden sonra, yarın sabah..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="notlar" className="mb-1.5 block text-sm font-medium text-slate-700">
          Arıza / Not <span className="font-normal text-slate-400">(opsiyonel)</span>
        </label>
        <textarea
          id="notlar"
          name="notlar"
          rows={3}
          placeholder="Kısaca sorunu anlatabilirsiniz"
          className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-accent-500 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600 sm:w-auto sm:px-8"
        >
          <Send className="size-4" aria-hidden="true" />
          Randevu Talebi Gönder
        </button>
        <p className="mt-3 text-xs text-slate-500">
          Gönder&apos;e bastığınızda talebiniz WhatsApp üzerinden iletilir.
        </p>
      </div>
    </form>
  );
}
