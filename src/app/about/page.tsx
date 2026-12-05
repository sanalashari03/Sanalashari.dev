import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { PageHero } from "@/components/PageHero";
import { AboutSection, ProcessSection, SkillsSection } from "@/components/sections";
import { CtaBanner } from "@/components/CtaBanner";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sana Lashari — Full Stack Engineer & AI Engineer building scalable web applications, APIs, dashboards and AI-powered products for international clients.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.about.eyebrow}
        outlineText={t.pages.about.outline}
        solidText={t.pages.about.solid}
        description={t.pages.about.desc}
      >
        <ButtonLink href="/projects">{t.hero.explore}</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          {t.hero.discuss}
        </ButtonLink>
      </PageHero>
      <AboutSection full />
      <SkillsSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
