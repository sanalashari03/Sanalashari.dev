import { SectionHeading } from "./SectionHeading";
import { Container } from "./ui";
import type { ReactNode } from "react";

/** Top-of-page heading used by every inner page (About, Projects, …). */
export function PageHero({
  eyebrow,
  outlineText,
  solidText,
  description,
  children,
}: {
  eyebrow: string;
  outlineText: string;
  solidText: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden="true" className="pattern-lattice pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <Container as="div" className="pb-6">
        <SectionHeading as="h1" eyebrow={eyebrow} outlineText={outlineText} solidText={solidText} description={description} />
        {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
      </Container>
    </div>
  );
}
