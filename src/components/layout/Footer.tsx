import React from "react";
import Link from "next/link";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import {
  CLINIC,
  telHref,
  whatsappHref,
} from "@/data/clinic";
import { SERVICE_CATEGORIES } from "@/data/services";
import { formatHours } from "@/lib/hours";
import Container from "@/components/ui/Container";

const PATIENT_INFO = [
  { href: "/book", label: "Book Appointment" },
  { href: "/faq", label: "New Patient FAQs" },
  { href: "/contact#insurance", label: "Insurance & Payment" },
  { href: "/emergency", label: "Dental Emergency" },
];

const CLINIC_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/#doctors", label: "Meet the Team" },
  { href: "/#experience", label: "Our Clinic" },
  { href: "/contact", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
];

export function Footer() {
  const hours = formatHours(CLINIC.hours);
  const socials = Object.entries(CLINIC.social).filter(([, v]) => !!v);

  return (
    <footer className="bg-neutral-900 text-neutral-300 pb-28 lg:pb-16 pt-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-6000 text-white text-lg font-bold">
                S
              </span>
              <span className="text-lg font-semibold text-white">{CLINIC.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-neutral-400">
              {CLINIC.tagline}
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPinIcon className="h-5 w-5 flex-shrink-0 text-primary-300 mt-0.5" />
                <span>
                  {CLINIC.addressLine1}
                  {CLINIC.addressLine2 ? `, ${CLINIC.addressLine2}` : ""}
                  <br />
                  {CLINIC.city}, {CLINIC.region} {CLINIC.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 flex-shrink-0 text-primary-300" />
                <a href={telHref} className="hover:text-white">
                  {CLINIC.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <EnvelopeIcon className="h-5 w-5 flex-shrink-0 text-primary-300" />
                <a href={`mailto:${CLINIC.email}`} className="hover:text-white">
                  {CLINIC.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#1EBE5D]"
              >
                WhatsApp us
              </a>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-lg bg-primary-6000 px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-700"
              >
                Book Appointment
              </Link>
            </div>
          </div>

          {/* Services */}
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="text-sm font-semibold text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((s) => (
                <li key={s.slug}>
                  <Link href="/#services" className="text-neutral-400 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Patient info */}
          <nav aria-labelledby="footer-patients">
            <h2 id="footer-patients" className="text-sm font-semibold text-white">
              Patients
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PATIENT_INFO.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-neutral-400 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-6 text-sm font-semibold text-white">Clinic</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLINIC_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-neutral-400 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hours */}
          <div>
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-primary-300" />
              Hours
            </h2>
            <dl className="mt-4 text-sm">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between py-1">
                  <dt className="text-neutral-400">{h.day}</dt>
                  <dd className="text-neutral-200">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Credibility strip */}
        <div className="mt-12 pt-8 border-t border-neutral-800 text-xs text-neutral-500 space-y-2">
          <p>{CLINIC.registration.dentalCouncil}</p>
          <p>{CLINIC.registration.clinicLicense}</p>
          <p className="pt-2">
            Information on this website is educational and does not replace a
            professional dental consultation. Treatment outcomes vary by individual.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-neutral-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            {LEGAL.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-neutral-500 hover:text-neutral-300"
              >
                {l.label}
              </Link>
            ))}
            {socials.length > 0 && (
              <span className="flex items-center gap-3 ml-2">
                {socials.map(([k, v]) => (
                  <a
                    key={k}
                    href={v}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize text-neutral-500 hover:text-neutral-300"
                  >
                    {k}
                  </a>
                ))}
              </span>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
