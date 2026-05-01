import React from "react";
import Image from "next/image";
import { StarIcon, CheckBadgeIcon, UsersIcon } from "@heroicons/react/24/solid";
import { PhoneIcon } from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";
import CtaButton from "@/components/ui/CtaButton";
import { CLINIC, telHref } from "@/data/clinic";

// Homepage hero — 3-second clarity: who / what / trust / action.
// Real clinic photo goes where the Unsplash placeholder is (Phase 2).
export function Hero() {
  const { googleRating, googleReviewCount, yearsEstablished, patientsTreated } =
    CLINIC.trust;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/60 via-neutral-50 to-white">
      <Container>
        <div className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-6000" />
              New patients welcome · Same-day emergency slots
            </span>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-[56px]">
              Gentle, modern dental care for your whole family.
            </h1>
            <p className="mt-5 max-w-xl text-base text-neutral-600 sm:text-lg">
              From routine checkups to complete smile makeovers, our team combines
              modern technology with genuine care. Walk-ins welcome. Honest quotes
              before any treatment begins.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CtaButton href="/book" variant="primary" size="lg">
                Book Appointment
              </CtaButton>
              <CtaButton
                href={telHref}
                variant="secondary"
                size="lg"
                icon={<PhoneIcon className="h-5 w-5" />}
              >
                Call {CLINIC.phoneDisplay}
              </CtaButton>
            </div>

            {/* Trust strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-6 max-w-xl">
              <div>
                <dt className="flex items-center gap-1 text-xs font-medium text-neutral-500">
                  <StarIcon className="h-4 w-4 text-amber-400" aria-hidden />
                  Google reviews
                </dt>
                <dd className="mt-1 text-lg font-semibold text-neutral-900">
                  {googleRating}{" "}
                  <span className="text-sm font-normal text-neutral-500">
                    · {googleReviewCount}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-xs font-medium text-neutral-500">
                  <CheckBadgeIcon className="h-4 w-4 text-primary-6000" aria-hidden />
                  Years established
                </dt>
                <dd className="mt-1 text-lg font-semibold text-neutral-900">
                  {yearsEstablished}+
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-xs font-medium text-neutral-500">
                  <UsersIcon className="h-4 w-4 text-primary-6000" aria-hidden />
                  Patients treated
                </dt>
                <dd className="mt-1 text-lg font-semibold text-neutral-900">
                  {patientsTreated}
                </dd>
              </div>
            </dl>
          </div>

          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[620px] w-full overflow-hidden rounded-3xl bg-neutral-100 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80"
                alt="Dentist examining a patient in a modern, well-lit clinic room"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {/* Floating credential card */}
              <div className="absolute bottom-5 left-5 right-5 md:left-5 md:right-auto md:max-w-[280px] rounded-2xl bg-white/95 backdrop-blur p-4 shadow-lg border border-neutral-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-6000 text-white">
                    <CheckBadgeIcon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">
                      Dental Council registered
                    </p>
                    <p className="text-xs text-neutral-500">
                      All dentists · verified credentials
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
