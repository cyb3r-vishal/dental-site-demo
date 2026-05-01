// Homepage FAQ preview. Tone: direct, short, reassuring — not marketing.
// Long-tail FAQ content belongs on the /faq page (Phase 2).

export interface Faq {
  q: string;
  a: string;
}

export const HOMEPAGE_FAQS: Faq[] = [
  {
    q: "Is the first consultation free?",
    a: "The first consultation is complimentary for new patients. It includes a basic oral exam and a written treatment plan, so you can decide without pressure.",
  },
  {
    q: "Do you accept insurance?",
    a: "We accept most major cashless insurance and TPA networks. Bring your card and we'll verify coverage before starting treatment.",
  },
  {
    q: "How long does a root canal take?",
    a: "Most single-canal root canals are completed in one 60–90 minute visit. Complex cases may need two visits. We'll tell you exactly which before starting.",
  },
  {
    q: "Are dental implants painful?",
    a: "The procedure is done under local anaesthesia, so you won't feel pain during placement. Mild soreness for 2–3 days afterwards is normal and well-managed with paracetamol.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. Our pediatric dentist, Dr. Priya Nair, sees children from age 2 upwards in a calm, kid-friendly environment.",
  },
  {
    q: "What if I have a dental emergency?",
    a: `Call us on our clinic number — we keep same-day slots for genuine emergencies like severe pain, knocked-out teeth or facial swelling.`,
  },
];
