import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { PageHero } from "@/components/PageHero";
import { CapabilitiesSection, SkillsSection } from "@/components/sections";
import { CtaBanner } from "@/components/CtaBanner";
import { TechStackSection } from "@/components/TechMarquee";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Sana Lashari: React.js, Next.js, TypeScript, Vue.js, Tailwind CSS, Node.js, PHP, Laravel, .NET, MySQL, PostgreSQL, AI integrations, LLM apps and chatbots.",
  alternates: { canonical: "/skills" },
};

export default async function SkillsPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.skills.eyebrow}
        outlineText={t.pages.skills.outline}
        solidText={t.pages.skills.solid}
        description={t.pages.skills.desc}
      />
      <TechStackSection />
      <SkillsSection />
      <CapabilitiesSection />
      <CtaBanner />
    </>
  );
}
