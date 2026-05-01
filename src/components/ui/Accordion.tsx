"use client";

import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface AccordionItem {
  q: string;
  a: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenIndex?: number | null;
}

export function Accordion({ items, defaultOpenIndex = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpenIndex);

  return (
    <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-neutral-900 hover:bg-neutral-50 focus-visible:outline-none focus-visible:bg-neutral-50"
            >
              <span>{item.q}</span>
              <ChevronDownIcon
                className={`h-5 w-5 flex-shrink-0 text-neutral-500 transition-transform ${
                  isOpen ? "rotate-180 text-primary-6000" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-neutral-600 leading-relaxed">
                {typeof item.a === "string" ? <p>{item.a}</p> : item.a}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default Accordion;
