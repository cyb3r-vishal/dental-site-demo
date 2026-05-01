import React from "react";
import { CalendarDaysIcon, PhoneIcon } from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";
import CtaButton from "@/components/ui/CtaButton";
import { CLINIC, telHref, whatsappHref } from "@/data/clinic";

// Replaces the newsletter section. Booking intent capture before footer.
export function FinalCta() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 to-primary-6000 px-6 py-14 text-center text-white sm:px-12 lg:px-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]"
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-100">
              Ready when you are
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Book your appointment in under a minute.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-50/90">
              Choose a convenient time online, or WhatsApp us and a real team
              member will respond within 30 minutes during clinic hours.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CtaButton
                href="/book"
                variant="secondary"
                size="lg"
                icon={<CalendarDaysIcon className="h-5 w-5" />}
                className="bg-white text-primary-700 hover:bg-neutral-100"
              >
                Book Appointment
              </CtaButton>
              <CtaButton
                href={whatsappHref}
                variant="whatsapp"
                size="lg"
              >
                WhatsApp Us
              </CtaButton>
              <CtaButton
                href={telHref}
                variant="ghost"
                size="lg"
                icon={<PhoneIcon className="h-5 w-5" />}
                className="text-white hover:bg-white/10"
              >
                {CLINIC.phoneDisplay}
              </CtaButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FinalCta;
