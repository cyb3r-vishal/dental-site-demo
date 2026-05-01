// Keep testimonials believable: first name + initial, treatment type, month.
// Replace with real Google reviews (with permission) before launch.

export interface Testimonial {
  name: string;          // "Rahul K."
  treatment: string;     // "Root canal"
  when: string;          // "Nov 2025"
  rating: 4 | 5;
  quote: string;         // 1–3 sentences, natural language
  source?: "Google" | "Practo" | "Clinic";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rahul K.",
    treatment: "Root canal",
    when: "Nov 2025",
    rating: 5,
    source: "Google",
    quote:
      "I was nervous about a root canal, but Dr. Shah walked me through every step and it was honestly painless. Back at work the next day.",
  },
  {
    name: "Meera S.",
    treatment: "Invisalign",
    when: "Sep 2025",
    rating: 5,
    source: "Google",
    quote:
      "Dr. Mehta showed me a 3D preview of my smile before I committed. Eight months in and the results are exactly what he predicted.",
  },
  {
    name: "Arjun P.",
    treatment: "Dental implant",
    when: "Aug 2025",
    rating: 5,
    source: "Google",
    quote:
      "Got a single implant after losing a tooth in an accident. The whole process took four months — no surprises on price and it feels completely normal.",
  },
  {
    name: "Kavya R.",
    treatment: "Kids' first visit",
    when: "Jul 2025",
    rating: 5,
    source: "Google",
    quote:
      "My five-year-old was terrified of the dentist. Dr. Nair spent twenty minutes just chatting with her before the check. No tears, actual smiles.",
  },
];
