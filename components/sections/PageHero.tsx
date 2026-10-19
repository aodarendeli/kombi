import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PageHero({
  breadcrumbItems,
  icon: Icon,
  title,
  description,
  gorsel,
  children,
}: {
  breadcrumbItems: { name: string; path: string }[];
  icon?: LucideIcon;
  title: string;
  description?: string;
  gorsel?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      {gorsel ? (
        <>
          <Image
            src={gorsel.src}
            alt={gorsel.alt}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-brand-950 via-brand-950/85 to-brand-950/40"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_15%_-10%,rgba(227,23,10,0.28),transparent),radial-gradient(ellipse_50%_50%_at_100%_0%,rgba(143,37,31,0.35),transparent)]"
        />
      )}

      <Container className="py-14 sm:py-20">
        <Breadcrumbs items={breadcrumbItems} variant="dark" />

        <div className="mt-6 flex items-start gap-4">
          {Icon && (
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
              <Icon className="size-7" aria-hidden="true" />
            </span>
          )}
          <div>
            <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
                {description}
              </p>
            )}
          </div>
        </div>

        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
