import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { PageHero } from "@/components/PageHero";
import { ExperienceSection, TestimonialsSection } from "@/components/sections";
import { CtaBanner } from "@/components/CtaBanner";
import { ButtonLink } from "@/components/ui";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Sana Lashari — Full Stack Engineer at HabibiSoft (Dubai, UAE), Frontend Developer at FIDSOR, and Web Developer Intern at HIST.",
  alternates: { canonical: "/experience" },
};

export default async function ExperiencePage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.experience.eyebrow}
        outlineText={t.pages.experience.outline}
        solidText={t.pages.experience.solid}
        description={t.pages.experience.desc}
      >
        <ButtonLink href={PROFILE.resumePdf} external>
          {t.common.downloadResume}
        </ButtonLink>
        <ButtonLink href={PROFILE.links.linkedin} external variant="outline">
          {t.pages.experience.linkedin}
        </ButtonLink>
      </PageHero>
      <ExperienceSection showEducation />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
