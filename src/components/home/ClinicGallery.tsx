import React from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";

// Placeholder clinic gallery. Swap every `src` with a real clinic photograph
// in Phase 2 — this is the single biggest trust upgrade you can make.
const PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    alt: "Clinic reception and waiting area, softly lit",
    caption: "Reception",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    alt: "Private treatment room with modern dental chair",
    caption: "Private treatment room",
  },
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    alt: "Dentist with intraoral camera attending a patient",
    caption: "Digital imaging",
  },
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80",
    alt: "Autoclave sterilization area",
    caption: "Sterilization area",
  },
  {
    src: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Consultation corner with treatment-plan screen",
    caption: "Consultation corner",
  },
];

export function ClinicGallery() {
  return (
    <Section
      id="experience"
      kicker="Inside the clinic"
      title="A space built for calm, hygienic care"
      description="Bright, private rooms. Autoclave-grade sterilization for every instrument. Wheelchair-accessible from the street entrance."
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
        {PHOTOS.map((p, i) => (
          <figure
            key={p.src}
            className={`relative overflow-hidden rounded-2xl bg-neutral-100 ${
              i === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
            <div className={`relative ${i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square"}`}>
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute bottom-2 left-2 rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export default ClinicGallery;
