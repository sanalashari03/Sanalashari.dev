"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { PortfolioProject } from "@/data/projects";
import { TechTag } from "./ui";
import { ProjectImage } from "./ProjectImage";
import { useDict } from "@/i18n/LocaleProvider";

export function ProjectCard({ project, priority = false }: { project: PortfolioProject; priority?: boolean }) {
  const liveIsGithub = project.liveUrl.includes("github.com");
  const t = useDict();

  return (
    <article className="glass-card group flex h-full flex-col">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0b0e13]"
        aria-label={`${project.name} — ${t.common.detailsAria}`}
      >
        <ProjectImage
          src={project.image}
          name={project.name}
          technologies={project.technologies}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute start-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/90 backdrop-blur">
          {project.statusLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{t.categories[project.category] ?? project.category}</p>
        <h3 className="dm-sans mt-2 text-lg font-bold text-white md:text-xl">
          <Link href={`/projects/${project.slug}`} className="hover:underline hover:underline-offset-4">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-gray-300">{project.tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-400">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.common.technologies}>
          {project.technologies.slice(0, 5).map((t) => (
            <li key={t}>
              <TechTag>{t}</TechTag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
          {!liveIsGithub && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:text-accent-soft"
            >
              {t.common.liveDemo} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          )}
          {project.caseStudySlug ? (
            <Link href={`/case-studies/${project.caseStudySlug}`} className="text-white underline underline-offset-4 hover:text-accent-soft">
              {t.common.caseStudy}
            </Link>
          ) : (
            <Link href={`/projects/${project.slug}`} className="text-white underline underline-offset-4 hover:text-accent-soft">
              {t.common.details}
            </Link>
          )}
          {(project.githubUrl || liveIsGithub) && (
            <a
              href={project.githubUrl ?? project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" /> {t.common.source}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
