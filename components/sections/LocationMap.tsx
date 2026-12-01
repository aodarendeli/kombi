import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isletme } from "@/lib/data/isletme";
import { haritaEmbedUrl, yolTarifiUrl } from "@/lib/harita";
import { bulunmaEki } from "@/lib/turkce";

export function LocationMap() {
  return (
    <section className="pb-20 sm:pb-24">
      <Container>
        <SectionHeading
          etiket="Konumumuz"
          baslik="Bizi Ziyaret Edin"
          aciklama={`Servis merkezimiz ${bulunmaEki(isletme.adres.ilce)}; Avrupa Yakası'nın tüm ilçelerine buradan yola çıkıyoruz.`}
        />

        {/* Kart haritanın yanında durur: üstüne binerse Google'ın kendi adres kartını ve kontrollerini örter */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 shadow-xl shadow-brand-950/5 lg:grid-cols-3">
          {/* Sabit yükseklik: harita yüklenirken sayfa kaymaz (CLS) */}
          <iframe
            src={haritaEmbedUrl()}
            title={`${isletme.ad} – ${isletme.adres.acikAdres}, ${isletme.adres.ilce}/${isletme.adres.il} konum haritası`}
            className="block h-90 w-full border-0 bg-surface sm:h-112 lg:col-span-2 lg:h-120"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <address className="flex flex-col justify-center border-t border-slate-200 p-6 not-italic sm:p-8 lg:border-t-0 lg:border-l">
            <div>
              <p className="font-display text-lg font-bold text-slate-900">{isletme.ad}</p>

              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  <span>
                    {isletme.adres.acikAdres}
                    <br />
                    {isletme.adres.postaKodu} {isletme.adres.ilce}/{isletme.adres.il}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {isletme.calismaSaatleri.metin}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  <a href={`tel:${isletme.telefonHref}`} className="font-semibold text-slate-900 hover:text-brand-700">
                    {isletme.telefonGorunen}
                  </a>
                </li>
              </ul>

              <a
                href={yolTarifiUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Yol Tarifi Al
              </a>
            </div>
          </address>
        </div>
      </Container>
    </section>
  );
}
