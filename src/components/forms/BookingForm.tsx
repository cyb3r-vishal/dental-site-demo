"use client";

import React, { useState } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import CtaButton from "@/components/ui/CtaButton";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CLINIC, telHref, whatsappHref } from "@/data/clinic";

// Minimum-friction booking form. Fields in the order listed in the UX plan:
// name → phone → whatsapp ok → service → date → slot → notes.
// No login, no email required, no DOB upfront.
type Slot = "morning" | "afternoon" | "evening";

interface FormState {
  name: string;
  phone: string;
  whatsappOk: boolean;
  service: string;
  preferredDate: string;
  slot: Slot | "";
  notes: string;
}

const INITIAL: FormState = {
  name: "",
  phone: "",
  whatsappOk: true,
  service: "",
  preferredDate: "",
  slot: "",
  notes: "",
};

export function BookingForm() {
  const [f, setF] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Min date = today (in user's local timezone).
  const today = new Date();
  const minDate = today.toISOString().split("T")[0];

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setF((s) => ({ ...s, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    // Basic client validation — server re-validates.
    if (f.name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    const phoneDigits = f.phone.replace(/\D/g, "");
    if (phoneDigits.length < 8) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(
        "We couldn't submit your request. Please try again, or call us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-primary-200 bg-primary-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-6000 text-white">
          <CheckCircleIcon className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-semibold text-neutral-900">
          Request received — thank you, {f.name.split(" ")[0] || "there"}.
        </h2>
        <p className="mt-3 text-neutral-700">
          A team member will confirm your slot on WhatsApp or call within
          30 minutes during clinic hours. Need anything urgent?
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton href={telHref} variant="secondary">
            Call {CLINIC.phoneDisplay}
          </CtaButton>
          <CtaButton href={whatsappHref} variant="whatsapp">
            WhatsApp Us
          </CtaButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 space-y-5"
    >
      {/* Name + Phone */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" required>
          <input
            type="text"
            required
            autoComplete="name"
            value={f.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputCls}
          />
        </Field>
        <Field label="Phone number" required hint="We'll confirm on this number.">
          <input
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={f.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputCls}
          />
        </Field>
      </div>

      {/* WhatsApp OK */}
      <label className="flex items-start gap-2 text-sm text-neutral-700">
        <input
          type="checkbox"
          checked={f.whatsappOk}
          onChange={(e) => update("whatsappOk", e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-primary-6000 focus:ring-primary-6000"
        />
        <span>It's OK to reach me on WhatsApp with confirmation & reminders.</span>
      </label>

      {/* Service + Date */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Service" hint="Optional — we'll help you choose.">
          <select
            value={f.service}
            onChange={(e) => update("service", e.target.value)}
            className={inputCls}
          >
            <option value="">I'm not sure yet</option>
            {SERVICE_CATEGORIES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="emergency">Dental emergency / pain</option>
          </select>
        </Field>

        <Field label="Preferred date" required>
          <input
            type="date"
            required
            min={minDate}
            value={f.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            className={inputCls}
          />
        </Field>
      </div>

      {/* Slot */}
      <Field label="Preferred time" required>
        <div className="grid grid-cols-3 gap-2">
          {([
            { v: "morning", label: "Morning", hint: "9 AM – 12 PM" },
            { v: "afternoon", label: "Afternoon", hint: "12 PM – 4 PM" },
            { v: "evening", label: "Evening", hint: "4 PM – 8 PM" },
          ] as const).map((opt) => {
            const selected = f.slot === opt.v;
            return (
              <button
                key={opt.v}
                type="button"
                onClick={() => update("slot", opt.v)}
                className={`rounded-xl border px-3 py-3 text-left text-sm transition ${
                  selected
                    ? "border-primary-6000 bg-primary-50 text-primary-800"
                    : "border-neutral-200 bg-white hover:border-neutral-300"
                }`}
                aria-pressed={selected}
              >
                <span className="block font-medium">{opt.label}</span>
                <span className="block text-xs text-neutral-500 mt-0.5">
                  {opt.hint}
                </span>
              </button>
            );
          })}
        </div>
      </Field>

      {/* Notes */}
      <Field label="Anything we should know?" hint="Pain level, past treatments, insurance — optional.">
        <textarea
          rows={3}
          value={f.notes}
          onChange={(e) => update("notes", e.target.value)}
          className={`${inputCls} resize-none`}
        />
      </Field>

      {errorMsg && (
        <p role="alert" className="text-sm text-secondary-700">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-neutral-500">
          By submitting, you agree to be contacted about this appointment. We don't
          share your details with third parties.
        </p>
        <CtaButton
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Request Appointment"}
        </CtaButton>
      </div>
    </form>
  );
}

/* ---------- presentational helpers ---------- */

const inputCls =
  "block w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-900 " +
  "placeholder:text-neutral-400 focus:border-primary-6000 focus:outline-none focus:ring-2 focus:ring-primary-6000/30";

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-sm font-medium text-neutral-800">
        <span>
          {label}
          {required && <span className="ml-0.5 text-secondary-6000">*</span>}
        </span>
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

export default BookingForm;
