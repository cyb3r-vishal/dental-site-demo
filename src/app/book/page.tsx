import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheckIcon,
  ClockIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";
import BookingForm from "@/components/forms/BookingForm";
import { CLINIC, telHref } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: `Request your dental appointment at ${CLINIC.name}. We confirm within 30 minutes during clinic hours. No forms to fill at the clinic.`,
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <div className="bg-neutral-50 py-12 lg:py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <nav className="mb-4 text-sm">
              <Link href="/" className="text-neutral-500 hover:text-primary-700">
                Home
              </Link>
              <span className="mx-2 text-neutral-400">/</span>
              <span className="text-neutral-800">Book Appointment</span>
            </nav>

            <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Book your appointment
            </h1>
            <p className="mt-3 max-w-xl text-neutral-600">
              Tell us a bit about you and when you'd like to visit. A real team
              member confirms every request — usually within 30 minutes during
              clinic hours.
            </p>

            <div className="mt-8">
              <BookingForm />
            </div>
          </div>

          <aside className="lg:col-span-2 space-y-4">
            <InfoCard
              icon={<ClockIcon className="h-5 w-5" />}
              title="Fast confirmation"
              body="We respond within 30 minutes during clinic hours via WhatsApp or phone."
            />
            <InfoCard
              icon={<ShieldCheckIcon className="h-5 w-5" />}
              title="No paperwork at the clinic"
              body="Fill this once and we'll have your details ready when you arrive."
            />
            <InfoCard
              icon={<CheckBadgeIcon className="h-5 w-5" />}
              title="No-pressure consultation"
              body="First consultation is complimentary. You decide what — if anything — to proceed with."
            />

            <div className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm">
              <p className="font-semibold text-neutral-900">Prefer to speak now?</p>
              <p className="mt-1 text-neutral-600">
                Call the clinic directly at{" "}
                <a href={telHref} className="font-medium text-primary-700">
                  {CLINIC.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-3 rounded-2xl border border-neutral-200 bg-white p-5">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold text-neutral-900">{title}</p>
        <p className="mt-1 text-sm text-neutral-600 leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
