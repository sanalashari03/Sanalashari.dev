import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ALL_PORTFOLIO_PROJECTS } from "@/data/projects";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { getProjects } from "@/i18n/content";
import { ButtonLink, Container, TechTag } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectImage } from "@/components/ProjectImage";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALL_PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = ALL_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: project.image ? { images: [{ url: project.image }] } : undefined,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = DICT[locale];
  const projects = getProjects(locale);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const liveIsGithub = project.liveUrl.includes("github.com");
  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <Container as="div" className="pt-28 md:pt-36">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {t.projectPage.all}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              {t.categories[project.category] ?? project.category} · {project.statusLabel}
            </p>
            <h1 className="dm-sans mt-3 text-3xl font-bold text-white md:text-4xl">{project.name}</h1>
            <p className="mt-2 text-lg text-gray-300">{project.tagline}</p>
            <p className="mt-5 leading-relaxed text-gray-400">{project.description}</p>

            <div className="mt-7 flex flex-wrap gap-4">
              {!liveIsGithub && (
                <ButtonLink href={project.liveUrl} external>
                  {t.common.visitLive} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </ButtonLink>
              )}
              {(project.githubUrl || liveIsGithub) && (
                <ButtonLink href={project.githubUrl ?? project.liveUrl} external variant="outline">
                  <FaGithub className="h-4 w-4" aria-hidden="true" /> {t.common.sourceCode}
                </ButtonLink>
              )}
              {project.caseStudySlug && (
                <ButtonLink href={`/case-studies/${project.caseStudySlug}`} variant="outline">
                  {t.projectPage.readCase}
                </ButtonLink>
              )}
            </div>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="relative aspect-[16/10]">
              <ProjectImage src={project.image} name={project.name} technologies={project.technologies} priority sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </Container>

      <Container className="py-14" labelledBy="project-details">
        <h2 id="project-details" className="sr-only">
          {t.projectPage.details}
        </h2>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{t.projectPage.myRole}</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">{project.role}</p>
            <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{t.projectPage.technologies}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t}>
                  <TechTag>{t}</TechTag>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{t.projectPage.contributions}</h3>
            <ul className="mt-4 space-y-3">
              {project.contributions.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{t.projectPage.features}</h3>
            <ul className="mt-4 space-y-3">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <Container className="pb-10" labelledBy="related-heading">
          <h2 id="related-heading" className="dm-sans text-xl font-bold uppercase tracking-widest text-white">
            <span className="text-outline">{t.common.more} </span>
            {t.categories[project.category] ?? project.category}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Container>
      )}

      <CtaBanner />
    </>
  );
}
