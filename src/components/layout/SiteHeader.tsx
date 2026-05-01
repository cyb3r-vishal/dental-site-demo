"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bars3Icon,
  XMarkIcon,
  PhoneIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { CLINIC, telHref } from "@/data/clinic";
import { SERVICE_CATEGORIES } from "@/data/services";
import CtaButton from "@/components/ui/CtaButton";

const MAIN_NAV = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services", hasMega: true },
  { href: "/#doctors", label: "Doctors" },
  { href: "/#experience", label: "Our Clinic" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
        isScrolled ? "shadow-sm border-b border-neutral-200" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-primary-700">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-6000 text-white text-lg font-bold">
            S
          </span>
          <span className="text-lg font-semibold tracking-tight text-neutral-900">
            {CLINIC.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {MAIN_NAV.map((item) =>
            item.hasMega ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-700"
                >
                  {item.label}
                  <ChevronDownIcon className="h-4 w-4" aria-hidden />
                </Link>
                {servicesOpen && (
                  <div className="absolute left-0 top-full w-80 rounded-2xl border border-neutral-200 bg-white p-3 shadow-lg">
                    <p className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Services
                    </p>
                    <ul>
                      {SERVICE_CATEGORIES.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/#services`}
                            className="block rounded-lg px-3 py-2 text-sm text-neutral-800 hover:bg-primary-50 hover:text-primary-700"
                          >
                            <span className="font-medium">{c.name}</span>
                            <span className="block text-xs text-neutral-500 mt-0.5">
                              {c.shortDesc}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-700"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-primary-700 px-3 py-2"
          >
            <PhoneIcon className="h-4 w-4" aria-hidden />
            {CLINIC.phoneDisplay}
          </a>
          <CtaButton href="/book" variant="primary" size="md">
            Book Appointment
          </CtaButton>
        </div>

        {/* Mobile: Book button + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <CtaButton href="/book" variant="primary" size="md" className="h-10 px-4 text-sm">
            Book
          </CtaButton>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-700"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white">
          <nav className="mx-auto max-w-[1200px] px-4 py-4">
            <ul className="space-y-1">
              {MAIN_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-neutral-800 hover:bg-neutral-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-neutral-200 space-y-2">
              <a
                href={telHref}
                className="flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-3 text-sm font-medium text-neutral-800"
              >
                <PhoneIcon className="h-5 w-5 text-primary-6000" />
                Call {CLINIC.phoneDisplay}
              </a>
              <CtaButton href="/book" variant="primary" size="md" block>
                Book Appointment
              </CtaButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
