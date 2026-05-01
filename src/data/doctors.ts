// Replace these with your real dentists in Phase 2.
// Keep the *shape* — credentials, registration number and a specific specialty
// are what build trust. No follower counts, no "likes", no ratings on bios.

export interface Doctor {
  slug: string;
  name: string;
  qualifications: string;   // e.g. "BDS, MDS – Orthodontics"
  role: string;             // short specialty label
  registrationNo: string;   // state dental council registration
  yearsExperience: number;
  bio: string;              // 2–3 sentences
  photo: string;            // replace with real headshot in Phase 2
  specialties: string[];    // chips shown on card
}

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-ananya-rao",
    name: "Dr. Ananya Rao",
    qualifications: "BDS, MDS – Prosthodontics",
    role: "Clinical Director & Implantologist",
    registrationNo: "MSDC-A-00000",
    yearsExperience: 15,
    bio:
      "Ananya has placed over 1,500 implants and leads the clinic's full-mouth rehabilitation cases. She trained at the Branemark Osseointegration Centre and focuses on honest, long-term treatment planning.",
    photo:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
    specialties: ["Dental Implants", "Full-Mouth Rehab", "Crowns & Bridges"],
  },
  {
    slug: "dr-rohan-mehta",
    name: "Dr. Rohan Mehta",
    qualifications: "BDS, MDS – Orthodontics",
    role: "Orthodontist",
    registrationNo: "MSDC-B-00000",
    yearsExperience: 12,
    bio:
      "Rohan is a certified Invisalign provider with over a decade of experience treating teens and adults. He believes in clear timelines and transparent pricing from day one.",
    photo:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    specialties: ["Invisalign", "Ceramic Braces", "Adult Orthodontics"],
  },
  {
    slug: "dr-priya-nair",
    name: "Dr. Priya Nair",
    qualifications: "BDS, MDS – Pediatric Dentistry",
    role: "Pediatric Dentist",
    registrationNo: "MSDC-C-00000",
    yearsExperience: 9,
    bio:
      "Priya's clinic room is stocked with storybooks and sugar-free stickers. She specialises in making a child's first dental visit calm, quick and genuinely positive.",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    specialties: ["Kids' Dentistry", "Preventive Care", "Sealants"],
  },
  {
    slug: "dr-vikram-shah",
    name: "Dr. Vikram Shah",
    qualifications: "BDS",
    role: "General & Cosmetic Dentist",
    registrationNo: "MSDC-D-00000",
    yearsExperience: 10,
    bio:
      "Vikram handles most same-day procedures — checkups, fillings, whitening and root canals. He is known for a gentle chair-side manner and clear post-op instructions.",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    specialties: ["Checkups & Cleaning", "Root Canals", "Whitening"],
  },
];
