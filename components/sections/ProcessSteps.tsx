import { PhoneCall, Search, BadgeCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const adimlar = [
  {
    icon: PhoneCall,
    baslik: "Bizi arayın",
    aciklama: "Telefon, WhatsApp veya formdan talebinizi iletin; size uygun saati birlikte belirleyelim.",
  },
  {
    icon: Search,
    baslik: "Ücretsiz tespit",
    aciklama: "Teknisyenimiz adresinize gelir, cihazı yerinde inceler ve arızayı açıkça anlatır.",
  },
  {
    icon: BadgeCheck,
    baslik: "Net fiyat, sizin onayınız",
    aciklama: "İşlem öncesi fiyatı net olarak paylaşırız; onay vermeden hiçbir işlem yapılmaz.",
  },
  {
    icon: Wrench,
    baslik: "Onarım ve garanti",
    aciklama: "İş yerinde tamamlanır, yapılan işçilik ve değişen parçalar garanti kapsamına alınır.",
  },
];

export function ProcessSteps() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          etiket="Nasıl Çalışıyoruz"
          baslik="4 Adımda Sorunsuz Servis"
          aciklama="Sürpriz fatura yok, belirsiz bekleme yok. Talebinizden garantili onarıma kadar her adımda ne olacağını bilirsiniz."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden border-t-2 border-dashed border-brand-200 lg:block"
          />
          <ol className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {adimlar.map((a, i) => (
            <li key={a.baslik} className="relative flex flex-col items-center text-center">
              <span className="relative flex size-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-lg shadow-brand-950/5 ring-1 ring-slate-200">
                <a.icon className="size-7" aria-hidden="true" />
                <span className="absolute -top-2.5 -right-2.5 flex size-7 items-center justify-center rounded-full bg-brand-600 font-display text-xs font-bold text-white ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 font-display text-lg font-bold text-slate-900">{a.baslik}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{a.aciklama}</p>
            </li>
          ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
