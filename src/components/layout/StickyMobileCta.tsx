"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PhoneIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";
import { CLINIC, telHref } from "@/data/clinic";

// Sticky bottom bar — mobile only. Shows after 320px of scroll.
// Primary CTA = Book, secondary = Call. Thumb-friendly 56px tall.
export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur transition-transform ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-lg gap-2 px-3 py-2.5">
        <a
          href={telHref}
          className="flex flex-1 items-center justify-center gap-2 h-12 rounded-xl border border-neutral-200 text-sm font-medium text-neutral-800"
          aria-label={`Call ${CLINIC.phoneDisplay}`}
        >
          <PhoneIcon className="h-5 w-5 text-primary-6000" />
          Call
        </a>
        <Link
          href="/book"
          className="flex flex-[1.4] items-center justify-center gap-2 h-12 rounded-xl bg-primary-6000 text-sm font-medium text-white shadow-sm"
        >
          <CalendarDaysIcon className="h-5 w-5" />
          Book Appointment
        </Link>
      </div>
    </div>
  );
}

export default StickyMobileCta;
