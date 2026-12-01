import Link from "next/link";
import { Fragment } from "react";

// Blog metinlerindeki küçük işaretlemeyi işler:
//   [bağlantı metni](/yol)  → iç link (next/link)
//   **metin**               → <strong>
// Tam markdown değil; içerik bizim veri dosyamızdan geldiği için bu kadarı yeterli.
const DESEN = /\[([^\]]+)\]\((\/[^)\s]*)\)|\*\*([^*]+)\*\*/g;

export function ZenginMetin({ metin }: { metin: string }) {
  const parcalar: React.ReactNode[] = [];
  let son = 0;

  for (const eslesme of metin.matchAll(DESEN)) {
    const [tam, linkMetni, yol, kalin] = eslesme;
    const i = eslesme.index ?? 0;
    if (i > son) parcalar.push(metin.slice(son, i));

    if (linkMetni && yol) {
      parcalar.push(
        <Link
          key={i}
          href={yol}
          className="font-semibold text-brand-600 underline decoration-brand-200 underline-offset-2 hover:decoration-brand-600"
        >
          {linkMetni}
        </Link>,
      );
    } else if (kalin) {
      parcalar.push(
        <strong key={i} className="font-semibold text-slate-900">
          {kalin}
        </strong>,
      );
    }
    son = i + tam.length;
  }
  if (son < metin.length) parcalar.push(metin.slice(son));

  return parcalar.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}
