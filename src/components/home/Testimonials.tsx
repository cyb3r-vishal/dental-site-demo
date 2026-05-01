import React from "react";
import { StarIcon } from "@heroicons/react/24/solid";
import Section from "@/components/ui/Section";
import { TESTIMONIALS } from "@/data/testimonials";
import { CLINIC } from "@/data/clinic";

export function Testimonials() {
  const { googleRating, googleReviewCount } = CLINIC.trust;
  return (
    <Section
      id="reviews"
      kicker="Real patients"
      title="What our patients say"
      description={
        <span>
          <span className="inline-flex items-center gap-1 font-medium text-neutral-800">
            <StarIcon className="h-4 w-4 text-amber-400" />
            {googleRating} / 5
          </span>{" "}
          across {googleReviewCount} verified Google reviews.
        </span>
      }
      tone="soft"
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {TESTIMONIALS.map((t, i) => (
          <li
            key={i}
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: t.rating }).map((_, k) => (
                <StarIcon key={k} className="h-4 w-4 text-amber-400" aria-hidden />
              ))}
            </div>
            <blockquote className="flex-1 text-sm leading-relaxed text-neutral-700">
              "{t.quote}"
            </blockquote>
            <div className="border-t border-neutral-100 pt-3 text-xs">
              <p className="font-semibold text-neutral-900">{t.name}</p>
              <p className="text-neutral-500">
                {t.treatment} · {t.when}
                {t.source && <span className="text-neutral-400"> · {t.source}</span>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Testimonials;
