import Image from "next/image";
import { Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PhoneLink } from "@/components/layout/PhoneLink";

export function CtaBanner({
  baslik = "Kombi veya klimanızda sorun mu var?",
  aciklama = "Hemen arayın, size en yakın teknisyeni yönlendirelim — arıza tespiti ücretsiz.",
}: {
  baslik?: string;
  aciklama?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-700 px-6 py-12 sm:px-12 sm:py-14">
          <Image
            src="/images/servis-ekipmanlari.jpg"
            alt=""
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="-z-20 object-cover opacity-30 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-brand-700 via-brand-600/90 to-brand-600/60"
          />

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <span className="hidden size-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm sm:flex">
                <Wrench className="size-8" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-balance text-white sm:text-3xl">
                  {baslik}
                </h2>
                <p className="mt-2 max-w-xl text-base text-white/85">{aciklama}</p>
              </div>
            </div>
            <PhoneLink
              variant="light"
              className="shrink-0 px-7 py-4 text-base shadow-xl shadow-brand-950/25"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
