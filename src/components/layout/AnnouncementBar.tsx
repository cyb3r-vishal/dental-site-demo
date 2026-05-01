import React from "react";
import { PhoneIcon, ClockIcon } from "@heroicons/react/24/outline";
import { CLINIC, telHref } from "@/data/clinic";
import { getTodayHoursLabel } from "@/lib/hours";

// Thin utility bar above the header.
// Shows today's hours on the left and the emergency phone on the right.
// Hidden on smallest screens (mobile already has the sticky bottom CTA).
export function AnnouncementBar() {
  const today = getTodayHoursLabel(CLINIC.hours);
  return (
    <div className="hidden sm:block bg-neutral-900 text-neutral-100 text-xs">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8 h-9">
        <p className="flex items-center gap-2">
          <ClockIcon className="h-4 w-4 text-primary-300" aria-hidden />
          <span>{today}</span>
        </p>
        <p className="flex items-center gap-4">
          <span className="hidden md:inline text-neutral-400">
            Dental emergency?
          </span>
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-primary-200"
          >
            <PhoneIcon className="h-4 w-4" aria-hidden />
            {CLINIC.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
}

export default AnnouncementBar;
