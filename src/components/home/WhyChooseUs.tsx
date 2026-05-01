import React from "react";
import Image from "next/image";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Section from "@/components/ui/Section";
import CtaButton from "@/components/ui/CtaButton";

// Three concrete, verifiable differentiators.
// Avoid vague words like "experienced" or "caring" — be specific.
const PILLARS = [
  {
    title: "Same-day emergency slots",
    desc: "Severe pain, knocked-out tooth or facial swelling? Call us — we hold daily slots for urgent cases.",
  },
  {
    title: "Transparent written quotes",
    desc: "You receive a detailed treatment plan with all costs before anything starts. No upsells, no surprises at the counter.",
  },
  {
    title: "Digital workflow, end-to-end",
    desc: "Intraoral scanning, digital X-rays and CBCT imaging — less waiting, lower radiation, better accuracy.",
  },
];

export function WhyChooseUs() {
  return (
    <Section id="why-us">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100">
          <Image
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
            alt="Dental treatment room with modern equipment"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-6000">
            Why patients choose us
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-neutral-900">
            Real differences, not buzzwords.
          </h2>
          <p className="mt-4 text-neutral-600">
            We keep things simple: a team you can reach, a plan you understand,
            and care that holds up for years — not just until you leave the chair.
          </p>

          <ul className="mt-8 space-y-5">
            {PILLARS.map((p) => (
              <li key={p.title} className="flex gap-3">
                <CheckCircleIcon
                  className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary-6000"
                  aria-hidden
                />
                <div>
                  <p className="font-semibold text-neutral-900">{p.title}</p>
                  <p className="mt-1 text-sm text-neutral-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <CtaButton href="/book" variant="primary">
              Book Appointment
            </CtaButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default WhyChooseUs;
