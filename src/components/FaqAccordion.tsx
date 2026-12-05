"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { FaqItem } from "@/data/portfolio-content";
import { useDict } from "@/i18n/LocaleProvider";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = useDict();

  return (
    <div className="mx-auto mt-12 max-w-[800px]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-md [box-shadow:inset_0_1px_0_rgba(255,255,255,0.1)]">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="border-b border-white/10 last:border-b-0">
              <button
                type="button"
                id={`faq-button-${idx}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 px-5 py-5 text-start md:px-6"
              >
                <span className="text-base font-semibold text-white md:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-white" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-panel-${idx}`}
                role="region"
                aria-labelledby={`faq-button-${idx}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-gray-400 md:px-6 md:pb-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card mt-8 p-6 text-center md:p-8">
        <h3 className="text-lg font-semibold text-white">{t.faq.still}</h3>
        <p className="mt-2 text-sm text-gray-400">
          {t.faq.stillDesc}
        </p>
        <Link
          href="/contact"
          className="btn-primary mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5"
        >
          {t.faq.cta}
        </Link>
      </div>
    </div>
  );
}
