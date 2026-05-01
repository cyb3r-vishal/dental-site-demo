import React from "react";
import Image from "next/image";
import { ClockIcon } from "@heroicons/react/24/outline";
import Section from "@/components/ui/Section";
import CtaButton from "@/components/ui/CtaButton";
import { FEATURED_TREATMENTS } from "@/data/services";

export function FeaturedTreatments() {
  return (
    <Section
      id="treatments"
      kicker="Most requested"
      title="Treatments patients ask about"
      description="A quick look at our most common procedures. Final fees always follow a proper exam — never a generic quote from a website."
      tone="soft"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {FEATURED_TREATMENTS.map((t) => (
          <article
            key={t.name}
            className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white sm:flex-row"
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:w-56 sm:flex-shrink-0">
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="(min-width: 640px) 14rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-neutral-900">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {t.blurb}
              </p>
              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex items-start gap-2 text-neutral-700">
                  <ClockIcon className="mt-0.5 h-4 w-4 text-neutral-400" aria-hidden />
                  <span>{t.durationNote}</span>
                </div>
                <p className="text-xs text-neutral-500">
                  <span className="font-medium text-neutral-700">Indicative fee:</span>{" "}
                  {t.feeNote}
                </p>
              </dl>
              <div className="mt-5 flex gap-3">
                <CtaButton href="/book" variant="primary" size="md" className="h-10 text-sm">
                  Book Consultation
                </CtaButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-neutral-500">
        All fees shown are indicative. Your dentist will confirm the exact plan
        and cost after examination.
      </p>
    </Section>
  );
}

export default FeaturedTreatments;
