"use client";

import { CalendarDaysIcon, PhoneIcon } from "@heroicons/react/24/outline";
import React, { useEffect, useRef } from "react";
import isInViewport from "@/utils/isInViewport";

let WIN_PREV_POSITION = 0;
if (typeof window !== "undefined") {
  WIN_PREV_POSITION = window.pageYOffset;
}

const PHONE_NUMBER = "+919875xxxxxxxx";
const WHATSAPP_LINK =
  "https://wa.me/919875xxxxx?text=Hi%2C%20I%20want%20to%20book%20an%20appointment.";

const FooterNav = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleEvent);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEvent = () => {
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(showHideHeaderMenu);
    }
  };

  const showHideHeaderMenu = () => {
    // if (typeof window === "undefined" || window?.innerWidth >= 768) {
    //   return null;
    // }

    let currentScrollPos = window.pageYOffset;
    if (!containerRef.current) return;

    // SHOW _ HIDE MAIN MENU
    if (currentScrollPos > WIN_PREV_POSITION) {
      if (
        isInViewport(containerRef.current) &&
        currentScrollPos - WIN_PREV_POSITION < 80
      ) {
        return;
      }

      containerRef.current.classList.add("FooterNav--hide");
    } else {
      if (
        !isInViewport(containerRef.current) &&
        WIN_PREV_POSITION - currentScrollPos < 80
      ) {
        return;
      }
      containerRef.current.classList.remove("FooterNav--hide");
    }

    WIN_PREV_POSITION = currentScrollPos;
  };

  return (
    <div
      ref={containerRef}
      className="FooterNav block md:!hidden p-2 bg-white dark:bg-neutral-800 fixed top-auto bottom-0 inset-x-0 z-30 border-t border-neutral-300 dark:border-neutral-700 
      transition-transform duration-300 ease-in-out"
    >
      <div className="w-full max-w-lg mx-auto grid grid-cols-2 gap-2 text-sm">
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-600 px-3 py-2.5 font-medium text-neutral-800 dark:text-neutral-100"
        >
          <PhoneIcon className="h-5 w-5" />
          <span>Call Me</span>
        </a>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-3 py-2.5 font-medium text-white"
        >
          
          <CalendarDaysIcon className="h-5 w-5" />
          <span>Book Appointment</span>
        </a>
      </div>
    </div>
  );
};

export default FooterNav;
