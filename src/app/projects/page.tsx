import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { fmt } from "@/i18n/config";
import { getProjects } from "@/i18n/content";
import { PageHero } from "@/components/PageHero";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { GitHubSection } from "@/components/GitHubSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Container } from "@/components/ui";
import { ALL_PORTFOLIO_PROJECTS } from "@/data/projects";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Live production projects by Sana Lashari — INGENEV, HabibiSoft, Qiyavo, FIDSOR, YEYO Rental, QHMC Pro, KAPL, SANA Online and more, plus open-source GitHub work.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.projects.eyebrow}
        outlineText={t.pages.projects.outline}
        solidText={t.pages.projects.solid}
        description={fmt(t.pages.projects.desc, { n: ALL_PORTFOLIO_PROJECTS.length })}
      />
      <Container className="py-10" labelledBy="portfolio-grid">
        <h2 id="portfolio-grid" className="sr-only">
          {t.pages.projects.allProjects}
        </h2>
        <ProjectsExplorer projects={getProjects(locale)} />
      </Container>
      <GitHubSection />
      <CtaBanner />
    </>
  );
}
