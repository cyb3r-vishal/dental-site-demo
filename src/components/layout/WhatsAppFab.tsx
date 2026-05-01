import React from "react";
import { whatsappHref } from "@/data/clinic";

// Floating WhatsApp button. Bottom-right on desktop; sits above the
// sticky mobile CTA on small screens so both remain tappable.
export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed z-40 right-4 bottom-20 lg:bottom-6 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      {/* WhatsApp mark */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden
      >
        <path d="M19.11 17.28c-.29-.14-1.7-.84-1.97-.94-.26-.1-.46-.14-.65.14-.19.29-.74.94-.91 1.13-.17.19-.33.22-.62.07-.29-.14-1.22-.45-2.33-1.44-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.59.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.65-1.57-.89-2.15-.23-.56-.47-.48-.65-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-.99 2.42.01 1.42 1.03 2.79 1.17 2.98.14.19 2.01 3.21 4.94 4.38 1.78.72 2.48.78 3.36.66.53-.07 1.7-.69 1.94-1.37.24-.67.24-1.24.17-1.37-.07-.13-.26-.21-.55-.35zM16.03 4C9.94 4 5 8.94 5 15.03c0 2.11.58 4.08 1.58 5.78L5 27l6.36-1.66a10.9 10.9 0 0 0 4.67 1.03h.01c6.09 0 11.03-4.94 11.03-11.03 0-2.95-1.15-5.72-3.24-7.81A10.97 10.97 0 0 0 16.03 4zm6.38 17.42a8.97 8.97 0 0 1-6.37 2.64h-.01a8.97 8.97 0 0 1-4.57-1.25l-.33-.19-3.77.99 1.01-3.68-.21-.34a8.98 8.98 0 0 1-1.37-4.77c0-4.95 4.03-8.97 8.98-8.97a8.97 8.97 0 0 1 8.97 8.98c0 2.4-.94 4.66-2.63 6.36z" />
      </svg>
    </a>
  );
}

export default WhatsAppFab;
