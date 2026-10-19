import { Phone } from "lucide-react";
import { isletme } from "@/lib/data/isletme";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.31.65 4.47 1.78 6.31L4 29l7.86-1.75A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.8a9.75 9.75 0 0 1-4.97-1.36l-.357-.212-4.664 1.04 1.02-4.55-.234-.373A9.74 9.74 0 0 1 5.2 15c0-5.96 4.844-10.8 10.804-10.8S26.8 9.04 26.8 15 21.964 24.8 16.004 24.8Zm5.55-7.35c-.303-.152-1.797-.888-2.076-.99-.278-.102-.48-.152-.682.152-.202.303-.783.99-.96 1.192-.177.202-.353.228-.657.076-.303-.152-1.28-.472-2.438-1.507-.901-.804-1.51-1.797-1.687-2.1-.177-.303-.019-.467.133-.618.137-.136.303-.353.454-.53.152-.177.202-.303.303-.505.101-.202.05-.379-.025-.53-.076-.152-.682-1.646-.935-2.253-.246-.591-.497-.511-.682-.52l-.581-.01c-.202 0-.53.076-.808.379-.278.303-1.06 1.036-1.06 2.528s1.086 2.933 1.238 3.135c.152.202 2.138 3.264 5.181 4.578.724.313 1.288.5 1.728.64.726.231 1.386.198 1.908.12.582-.087 1.797-.735 2.05-1.444.253-.71.253-1.318.177-1.445-.076-.126-.278-.202-.581-.354Z" />
    </svg>
  );
}

/**
 * Sayfanın alt köşelerinde sabit iletişim butonları:
 * solda tıkla-ara (tel:), sağda WhatsApp. Mobilde yuvarlak ikon,
 * md ve üstünde etiketli "hap" biçiminde görünür.
 */
export function FloatingActions() {
  const mesaj = encodeURIComponent(
    "Merhaba, kombi/klima servis talebim için bilgi almak istiyorum.",
  );

  return (
    <>
      <a
        href={`tel:${isletme.telefonHref}`}
        aria-label={`Hemen arayın: ${isletme.telefonGorunen}`}
        className="group fixed bottom-5 left-4 z-40 flex items-center gap-3 rounded-full bg-brand-600 p-1.5 text-white shadow-xl shadow-brand-600/35 ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700 sm:left-6 md:bottom-6 md:pr-6"
      >
        <span className="relative flex size-12 items-center justify-center rounded-full bg-white/15">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-brand-400 opacity-60 motion-safe:animate-ping"
          />
          <Phone className="relative size-5 motion-safe:group-hover:animate-pulse" aria-hidden="true" />
        </span>
        <span className="hidden flex-col leading-tight md:flex">
          <span className="text-[11px] font-medium text-white/80">Hemen Arayın</span>
          <span className="font-display text-base font-bold tracking-wide">
            {isletme.telefonGorunen}
          </span>
        </span>
      </a>

      <a
        href={`https://wa.me/${isletme.whatsappNumara}?text=${mesaj}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp'tan yazın"
        className="fixed right-4 bottom-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] p-1.5 text-white shadow-xl shadow-[#25D366]/35 ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:right-6 md:bottom-6 md:pr-6"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-white/15">
          <WhatsAppIcon className="size-7" />
        </span>
        <span className="hidden flex-col leading-tight md:flex">
          <span className="text-[11px] font-medium text-white/85">WhatsApp</span>
          <span className="font-display text-base font-bold">Mesaj Gönderin</span>
        </span>
      </a>
    </>
  );
}
