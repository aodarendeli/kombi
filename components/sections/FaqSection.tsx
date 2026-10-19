import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection({
  items,
  baslik = "Sıkça Sorulan Sorular",
}: {
  items: { soru: string; cevap: string }[];
  baslik?: string;
}) {
  if (items.length === 0) return null;

  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-4"
          etiket="SSS"
          baslik={baslik}
          aciklama="Aklınıza takılan başka bir soru varsa bizi aramaktan çekinmeyin."
        />
        <div className="lg:col-span-8">
          <Accordion items={items} />
        </div>
      </Container>
    </section>
  );
}
