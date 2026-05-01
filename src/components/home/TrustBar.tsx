import React from "react";
import {
  ShieldCheckIcon,
  AcademicCapIcon,
  SparklesIcon,
  ClockIcon,
  CreditCardIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";

// Quick row of trust points between the hero and services.
// Icon + one-liner — no marketing claims, only verifiable facts.
const POINTS = [
  {
    icon: ShieldCheckIcon,
    title: "Hospital-grade sterilization",
    sub: "Autoclave, single-use tools",
  },
  {
    icon: AcademicCapIcon,
    title: "Dental Council registered",
    sub: "All dentists verified",
  },
  {
    icon: SparklesIcon,
    title: "Digital X-ray & scanning",
    sub: "Low radiation, instant results",
  },
  {
    icon: ClockIcon,
    title: "Same-day emergencies",
    sub: "Call for urgent slots",
  },
  {
    icon: CreditCardIcon,
    title: "Cashless insurance",
    sub: "Major TPAs accepted",
  },
  {
    icon: HeartIcon,
    title: "No-pressure consultation",
    sub: "Written quote, every time",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-neutral-200 bg-white py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {POINTS.map(({ icon: Icon, title, sub }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-neutral-900 leading-tight">
                  {title}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">{sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default TrustBar;
