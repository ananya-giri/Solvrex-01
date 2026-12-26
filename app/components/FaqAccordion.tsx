"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface sm:rounded-3xl">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-sm text-muted transition-transform duration-200 ${
                  isOpen ? "rotate-45 text-foreground" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
