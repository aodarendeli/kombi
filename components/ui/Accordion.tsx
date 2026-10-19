"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export function Accordion({
  items,
}: {
  items: { soru: string; cevap: string }[];
}) {
  return (
    <RadixAccordion.Root type="single" collapsible className="space-y-3">
      {items.map((item, i) => (
        <RadixAccordion.Item key={i} value={`item-${i}`} className="rounded-2xl bg-white px-5 ring-1 ring-slate-200/80 transition-shadow data-[state=open]:shadow-lg data-[state=open]:shadow-brand-950/5 data-[state=open]:ring-brand-200 sm:px-6">
          <RadixAccordion.Header>
            <RadixAccordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-slate-900">
              {item.soru}
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors group-data-[state=open]:bg-brand-600 group-data-[state=open]:text-white">
                <ChevronDown
                  className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className="overflow-hidden pb-5 text-sm leading-relaxed text-slate-600 data-[state=open]:animate-[accordion-down_200ms_ease-out] data-[state=closed]:animate-[accordion-up_200ms_ease-out]">
            {item.cevap}
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
