import React from "react";
import {
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import Section from "@/components/ui/Section";

const STEPS = [
  {
    n: 1,
    icon: CalendarDaysIcon,
    title: "Book in 60 seconds",
    desc: "Choose a day and time slot online, or tell us your preference over WhatsApp. We confirm within 30 minutes during clinic hours.",
  },
  {
    n: 2,
    icon: ClipboardDocumentCheckIcon,
    title: "Meet your dentist",
    desc: "A thorough exam, digital X-rays if needed, and a written treatment plan with clear pricing. No obligation to proceed.",
  },
  {
    n: 3,
    icon: SparklesIcon,
    title: "Begin treatment, at your pace",
    desc: "Book the next visit when you're ready. We send gentle reminders and are always a phone call away afterwards.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      kicker="Simple, predictable"
      title="How your visit works"
      tone="soft"
    >
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map(({ n, icon: Icon, title, desc }) => (
          <li
            key={n}
            className="relative rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary-6000 text-sm font-semibold text-white">
              {n}
            </span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 mt-2">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">
              {title}
            </h3>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
              {desc}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default HowItWorks;
