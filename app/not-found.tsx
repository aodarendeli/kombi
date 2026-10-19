import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PhoneLink } from "@/components/layout/PhoneLink";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-brand-900">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
        Aradığınız sayfa bulunamadı
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        Bu sayfa kaldırılmış veya hiç var olmamış olabilir. Aşağıdan
        anasayfaya dönebilir ya da doğrudan bizi arayabilirsiniz.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Anasayfaya Dön
        </Link>
        <PhoneLink />
      </div>
    </Container>
  );
}
