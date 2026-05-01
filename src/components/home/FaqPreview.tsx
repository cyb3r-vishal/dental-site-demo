import React from "react";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Accordion from "@/components/ui/Accordion";
import { HOMEPAGE_FAQS } from "@/data/faqs";

export function FaqPreview() {
  return (
    <Section
      id="faq"
      kicker="Questions, answered"
      title="Common questions from new patients"
      container="narrow"
    >
      <Accordion items={HOMEPAGE_FAQS.map((f) => ({ q: f.q, a: f.a }))} />

      <p className="mt-6 text-center text-sm text-neutral-500">
        Still curious?{" "}
        <Link href="/faq" className="font-medium text-primary-700 hover:underline">
          See all FAQs →
        </Link>
      </p>

      {/* FAQ schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOMEPAGE_FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </Section>
  );
}

export default FaqPreview;
