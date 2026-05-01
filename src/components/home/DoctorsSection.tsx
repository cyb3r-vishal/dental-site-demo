import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import Section from "@/components/ui/Section";
import { DOCTORS } from "@/data/doctors";

// Dentist credibility cards. No likes, no follows, no ratings.
// Credentials (qualifications + registration #) are the trust signal.
export function DoctorsSection() {
  return (
    <Section
      id="doctors"
      kicker="Meet the team"
      title="Dentists you can trust with your smile"
      description="Every treatment is performed by a Dental Council–registered dentist. Full credentials and registration numbers, published honestly."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {DOCTORS.map((d) => (
          <li
            key={d.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:shadow-md"
          >
            <div className="relative aspect-[4/5] w-full bg-neutral-100">
              <Image
                src={d.photo}
                alt={`${d.name}, ${d.role}`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-base font-semibold text-neutral-900">{d.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-primary-700">
                {d.qualifications}
              </p>
              <p className="mt-2 text-sm text-neutral-600">{d.role}</p>
              <p className="mt-3 text-xs text-neutral-500">
                {d.yearsExperience}+ years · {d.registrationNo}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.specialties.slice(0, 2).map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] text-neutral-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-4 inline-flex items-center gap-1 text-xs text-neutral-500">
                <CheckBadgeIcon className="h-4 w-4 text-primary-6000" />
                Verified credentials
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-sm text-neutral-500">
        <Link href="/#doctors" className="font-medium text-primary-700 hover:underline">
          See full team bios →
        </Link>
      </p>
    </Section>
  );
}

export default DoctorsSection;
