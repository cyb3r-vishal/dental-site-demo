import React from "react";
import Link from "next/link";
import { MapPinIcon, ClockIcon, PhoneIcon } from "@heroicons/react/24/outline";
import Section from "@/components/ui/Section";
import { CLINIC, telHref, mapsEmbedSrc } from "@/data/clinic";
import { formatHours } from "@/lib/hours";

export function LocationHours() {
  const hours = formatHours(CLINIC.hours);
  return (
    <Section
      id="location"
      kicker="Find us"
      title="Visit the clinic"
      description="Easy to find, wheelchair-accessible, and just a short walk from public transport."
      tone="soft"
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="overflow-hidden rounded-2xl border border-neutral-200 lg:col-span-3">
          <div className="relative aspect-[4/3] w-full bg-neutral-100">
            <iframe
              src={mapsEmbedSrc}
              title={`Map to ${CLINIC.name}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="lg:col-span-2 rounded-2xl border border-neutral-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-neutral-900">
            {CLINIC.name}
          </h3>
          <p className="mt-3 flex items-start gap-2 text-sm text-neutral-700">
            <MapPinIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-6000" />
            <span>
              {CLINIC.addressLine1}
              {CLINIC.addressLine2 && `, ${CLINIC.addressLine2}`}
              <br />
              {CLINIC.city}, {CLINIC.region} {CLINIC.postalCode}
            </span>
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <PhoneIcon className="h-5 w-5 text-primary-6000" />
            <a href={telHref} className="font-medium text-neutral-800 hover:text-primary-700">
              {CLINIC.phoneDisplay}
            </a>
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-neutral-800">
            <ClockIcon className="h-5 w-5 text-primary-6000" />
            Hours
          </div>
          <dl className="mt-2 text-sm">
            {hours.map((h) => (
              <div key={h.day} className="flex justify-between border-b border-neutral-100 py-1.5 last:border-0">
                <dt className="text-neutral-600">{h.day}</dt>
                <dd className="font-medium text-neutral-800">{h.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <Link
              href={CLINIC.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:underline"
            >
              Get directions →
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default LocationHours;
