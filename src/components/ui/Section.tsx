import React from "react";
import Container from "./Container";

export interface SectionProps {
  id?: string;
  kicker?: string;           // small uppercase label above the title
  title?: React.ReactNode;   // h2
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "white" | "soft" | "primary"; // background
  spacing?: "tight" | "normal" | "loose";
  container?: "default" | "narrow" | "wide";
  children: React.ReactNode;
  className?: string;
  headerActions?: React.ReactNode;
}

// Every homepage section should render through <Section /> for consistent
// vertical rhythm, background treatment and heading hierarchy.
export function Section({
  id,
  kicker,
  title,
  description,
  align = "left",
  tone = "white",
  spacing = "normal",
  container = "default",
  children,
  className = "",
  headerActions,
}: SectionProps) {
  const bg =
    tone === "soft"
      ? "bg-neutral-50"
      : tone === "primary"
      ? "bg-primary-600 text-white"
      : "bg-white";

  const pad =
    spacing === "tight"
      ? "py-12 lg:py-16"
      : spacing === "loose"
      ? "py-20 lg:py-28"
      : "py-16 lg:py-24";

  const hasHeader = Boolean(kicker || title || description);
  const headerAlign = align === "center" ? "text-center mx-auto" : "";

  return (
    <section id={id} className={`${bg} ${pad} ${className}`}>
      <Container size={container}>
        {hasHeader && (
          <div className={`mb-10 lg:mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${align === "center" ? "md:flex-col md:items-center" : ""}`}>
            <div className={`max-w-2xl ${headerAlign}`}>
              {kicker && (
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${
                    tone === "primary" ? "text-primary-100" : "text-primary-6000"
                  }`}
                >
                  {kicker}
                </p>
              )}
              {title && (
                <h2
                  className={`text-3xl md:text-4xl font-semibold tracking-tight ${
                    tone === "primary" ? "text-white" : "text-neutral-900"
                  }`}
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  className={`mt-4 text-base md:text-lg ${
                    tone === "primary" ? "text-primary-50/90" : "text-neutral-600"
                  }`}
                >
                  {description}
                </p>
              )}
            </div>
            {headerActions && (
              <div className="flex-shrink-0">{headerActions}</div>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

export default Section;
