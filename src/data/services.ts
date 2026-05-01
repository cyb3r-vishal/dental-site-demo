// Service catalog — 5 categories. Phase 2 will add per-treatment detail data.
// No e-commerce prices; ranges only, always followed by a consultation note.

export type ServiceCategorySlug =
  | "general-dentistry"
  | "cosmetic-dentistry"
  | "orthodontics"
  | "implants"
  | "pediatric-dentistry";

export interface ServiceCategory {
  slug: ServiceCategorySlug;
  name: string;
  shortDesc: string;      // 1 line, used on homepage cards
  blurb: string;          // 2–3 lines, used on category hero
  icon: string;           // heroicons name or emoji fallback
  heroImage: string;      // replace with real clinic photo in Phase 2
  treatments: string[];   // treatment names (slugs come in Phase 2)
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    shortDesc: "Checkups, cleanings, fillings and root canals — the essentials, done well.",
    blurb:
      "Preventive care is the foundation of lifelong oral health. Our general dentistry covers everything from routine scaling to root canal therapy, performed with modern equipment and a gentle approach.",
    icon: "ShieldCheckIcon",
    heroImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    treatments: [
      "Checkup & Cleaning",
      "Tooth-Coloured Fillings",
      "Root Canal Treatment",
      "Tooth Extraction",
      "Gum Disease Treatment",
    ],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDesc: "Whitening, veneers and smile makeovers for confident, natural-looking results.",
    blurb:
      "Subtle or dramatic, we focus on results that look like you — only healthier. Every cosmetic plan starts with a detailed consultation and a clear, no-pressure quote.",
    icon: "SparklesIcon",
    heroImage:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80",
    treatments: [
      "Professional Teeth Whitening",
      "Porcelain Veneers",
      "Dental Bonding",
      "Smile Makeover",
    ],
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    shortDesc: "Invisalign and modern braces to straighten teeth at any age.",
    blurb:
      "Digital scans, 3D treatment planning and a choice between clear aligners or discreet braces. Suitable for teens and adults.",
    icon: "AdjustmentsHorizontalIcon",
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    treatments: [
      "Invisalign Clear Aligners",
      "Ceramic Braces",
      "Metal Braces",
      "Retainers",
    ],
  },
  {
    slug: "implants",
    name: "Dental Implants",
    shortDesc: "Permanent, natural-feeling replacements for missing teeth.",
    blurb:
      "Single-tooth implants to full-mouth rehabilitation, planned with CBCT imaging and placed by an experienced implantologist. Honest timelines, honest outcomes.",
    icon: "CubeTransparentIcon",
    heroImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    treatments: [
      "Single Tooth Implant",
      "Multiple Implants",
      "All-on-4 / All-on-6",
      "Bone Grafting",
    ],
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    shortDesc: "A calm, friendly first dental experience for children.",
    blurb:
      "From a child's first visit to sealants and fluoride treatments, we make dental care stress-free — for kids and parents.",
    icon: "HeartIcon",
    heroImage:
      "https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=1200&q=80",
    treatments: [
      "First Dental Visit",
      "Fluoride Treatment",
      "Dental Sealants",
      "Kids' Cavity Care",
    ],
  },
];

// Featured treatments shown on the homepage (curated, NOT a product grid).
// `feeNote` is a humane disclosure line — never a hard price tag.
export interface FeaturedTreatment {
  name: string;
  category: ServiceCategorySlug;
  blurb: string;
  feeNote: string;
  image: string;
  durationNote: string;
}

export const FEATURED_TREATMENTS: FeaturedTreatment[] = [
  {
    name: "Professional Teeth Whitening",
    category: "cosmetic-dentistry",
    blurb:
      "In-clinic whitening using enamel-safe gels. Visible brightness after a single 60-minute session.",
    feeNote: "Starts ₹6,000 · Final quote after exam",
    durationNote: "1 session · 60 min",
    image:
      "https://images.pexels.com/photos/3845564/pexels-photo-3845564.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Dental Implants",
    category: "implants",
    blurb:
      "Titanium implants planned with CBCT imaging. Function and feel close to a natural tooth.",
    feeNote: "From ₹28,000 per implant · Plan after consultation",
    durationNote: "2–3 visits over 3–6 months",
    image:
      "https://images.pexels.com/photos/3845731/pexels-photo-3845731.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Invisalign Clear Aligners",
    category: "orthodontics",
    blurb:
      "Straighten teeth with near-invisible aligners. Digital scans, no messy impressions.",
    feeNote: "Consultation required · Fees based on case complexity",
    durationNote: "6–18 months typical",
    image:
      "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Routine Checkup & Cleaning",
    category: "general-dentistry",
    blurb:
      "Comprehensive exam, digital X-rays if needed, and ultrasonic scaling. Recommended every 6 months.",
    feeNote: "Starts ₹1,200 · Insurance accepted",
    durationNote: "45 min",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
  },
];
