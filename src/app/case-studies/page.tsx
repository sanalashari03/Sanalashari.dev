import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { getCaseStudies } from "@/i18n/content";
import { PageHero } from "@/components/PageHero";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/Reveal";
import { Container } from "@/components/ui";
import { CASE_STUDIES } from "@/data/projects";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "In-depth case studies of production platforms engineered by Sana Lashari — the challenge, approach, contributions and outcome.",
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudiesPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.caseStudies.eyebrow}
        outlineText={t.pages.caseStudies.outline}
        solidText={t.pages.caseStudies.solid}
        description={t.pages.caseStudies.desc}
      />
      <Container className="py-10" labelledBy="cs-list">
        <h2 id="cs-list" className="sr-only">
          {t.pages.caseStudies.all}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getCaseStudies(locale).map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <CaseStudyCard study={s} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBanner />
    </>
  );
}
