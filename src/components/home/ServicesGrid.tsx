import React from "react";
import Link from "next/link";
import {
  ShieldCheckIcon,
  SparklesIcon,
  AdjustmentsHorizontalIcon,
  CubeTransparentIcon,
  HeartIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Section from "@/components/ui/Section";
import { SERVICE_CATEGORIES } from "@/data/services";

// Map icon strings in data/services.ts to real Heroicon components.
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheckIcon,
  SparklesIcon,
  AdjustmentsHorizontalIcon,
  CubeTransparentIcon,
  HeartIcon,
};

export function ServicesGrid() {
  return (
    <Section
      id="services"
      kicker="What we do"
      title="Dental care for every stage of life"
      description="Five focused specialties under one roof — no referrals across town, no guesswork. Every plan begins with a thorough exam and a written quote."
      spacing="normal"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CATEGORIES.map((s) => {
          const Icon = ICONS[s.icon] ?? ShieldCheckIcon;
          return (
            <Link
              key={s.slug}
              href="/#services"
              className="group relative flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 group-hover:bg-primary-6000 group-hover:text-white transition">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="text-lg font-semibold text-neutral-900">{s.name}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {s.shortDesc}
              </p>
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {s.treatments.slice(0, 3).map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                Learn more
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

export default ServicesGrid;
