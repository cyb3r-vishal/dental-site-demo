// Single source of truth for NAP (Name / Address / Phone) and brand details.
// Update this file and the entire site updates — header, footer, CTAs,
// schema, metadata, WhatsApp links and booking form all read from here.

export const CLINIC = {
  name: "SmileCare Dental",
  tagline: "Gentle, modern dental care for your whole family.",
  siteUrl: "https://www.smilecaredental.example",
  email: "hello@smilecaredental.example",

  // Phone — keep raw E.164 for tel: links and human-readable for display.
  phoneE164: "+919875000000",
  phoneDisplay: "+91 98750 00000",

  // WhatsApp — business number (may be same as phone).
  whatsappE164: "919875000000",
  whatsappPrefill: "Hi, I'd like to book a dental appointment.",

  // Address — used in footer, contact page, JSON-LD and Google Maps.
  addressLine1: "123 MG Road, 2nd Floor",
  addressLine2: "Above City Pharmacy",
  city: "Pune",
  region: "Maharashtra",
  postalCode: "411001",
  country: "IN",

  // Geo (for schema + map). Replace with the real clinic coordinates.
  latitude: 18.5204,
  longitude: 73.8567,

  // Google Maps embed — keep as q= so it's easy to swap without an API key.
  mapsQuery: "SmileCare Dental, MG Road, Pune",
  mapsLink: "https://maps.google.com/?q=SmileCare+Dental+MG+Road+Pune",

  // Social — leave empty strings if not used; footer hides empty entries.
  social: {
    instagram: "https://instagram.com/smilecaredental",
    facebook: "https://facebook.com/smilecaredental",
    youtube: "",
    google: "https://g.page/smilecaredental",
  },

  // Hours. Use 24h "HH:MM" strings. `closed: true` for days off.
  hours: [
    { day: "Monday",    open: "09:00", close: "20:00", closed: false },
    { day: "Tuesday",   open: "09:00", close: "20:00", closed: false },
    { day: "Wednesday", open: "09:00", close: "20:00", closed: false },
    { day: "Thursday",  open: "09:00", close: "20:00", closed: false },
    { day: "Friday",    open: "09:00", close: "20:00", closed: false },
    { day: "Saturday",  open: "09:00", close: "18:00", closed: false },
    { day: "Sunday",    open: "10:00", close: "14:00", closed: false },
  ],

  // Trust numbers shown in the hero trust strip. Only real, verifiable facts.
  trust: {
    yearsEstablished: 15,
    patientsTreated: "12,000+",
    googleRating: 4.9,
    googleReviewCount: 312,
  },

  // Registrations/licenses — shown in footer for credibility + compliance.
  registration: {
    dentalCouncil: "Maharashtra State Dental Council Reg. No. XXXXX",
    clinicLicense: "Clinic Establishment License: MH/PUN/XXXX/2025",
  },
} as const;

export type ClinicInfo = typeof CLINIC;

// Handy derived helpers.
export const telHref = `tel:${CLINIC.phoneE164}`;
export const whatsappHref = `https://wa.me/${CLINIC.whatsappE164}?text=${encodeURIComponent(
  CLINIC.whatsappPrefill,
)}`;
export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  CLINIC.mapsQuery,
)}&output=embed`;
