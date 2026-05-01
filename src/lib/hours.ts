import type { CLINIC as ClinicShape } from "@/data/clinic";

type Hours = (typeof ClinicShape)["hours"];

// Convert "09:00" to "9:00 AM"
function fmt(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
}

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export function getTodayHoursLabel(hours: Hours): string {
  const todayName = DAYS[new Date().getDay()];
  const today = hours.find((h) => h.day === todayName);
  if (!today || today.closed) return `Closed today`;
  return `Open today · ${fmt(today.open)} – ${fmt(today.close)}`;
}

export function formatHours(hours: Hours) {
  return hours.map((h) => ({
    day: h.day,
    label: h.closed ? "Closed" : `${fmt(h.open)} – ${fmt(h.close)}`,
  }));
}
