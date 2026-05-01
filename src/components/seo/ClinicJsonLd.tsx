import React from "react";
import { CLINIC } from "@/data/clinic";

// JSON-LD for schema.org Dentist. Injected once in the root layout so it
// appears on every page. Review content, services and hours on the client
// side reflect the same source of truth in `src/data/clinic.ts`.
export function ClinicJsonLd() {
  const openingHours = CLINIC.hours
    .filter((h) => !h.closed)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC.name,
    url: CLINIC.siteUrl,
    telephone: CLINIC.phoneE164,
    image: `${CLINIC.siteUrl}/og-cover.jpg`,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CLINIC.addressLine1}, ${CLINIC.addressLine2}`.trim(),
      addressLocality: CLINIC.city,
      addressRegion: CLINIC.region,
      postalCode: CLINIC.postalCode,
      addressCountry: CLINIC.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.latitude,
      longitude: CLINIC.longitude,
    },
    openingHoursSpecification: openingHours,
    medicalSpecialty: ["Dentistry"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CLINIC.trust.googleRating,
      reviewCount: CLINIC.trust.googleReviewCount,
    },
    sameAs: Object.values(CLINIC.social).filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default ClinicJsonLd;
