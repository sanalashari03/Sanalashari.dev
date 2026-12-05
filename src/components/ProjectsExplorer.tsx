"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECT_CATEGORIES, type PortfolioProject, type ProjectCategory } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { ProjectCard } from "./ProjectCard";
import { useDict } from "@/i18n/LocaleProvider";
import { fmt } from "@/i18n/config";

const REPO_CATEGORY: ProjectCategory = "Open Source & GitHub";

/**
 * Filterable grid of every project.
 * With `collapseRepos`, GitHub repositories stay hidden under a
 * "View All Repositories" button until the visitor asks for them.
 */
export function ProjectsExplorer({
  projects,
  collapseRepos = false,
}: {
  projects: PortfolioProject[];
  collapseRepos?: boolean;
}) {
  const t = useDict();
  const [active, setActive] = useState<ProjectCategory>("All");
  const [showRepos, setShowRepos] = useState(!collapseRepos);

  const repoCount = projects.filter((p) => p.category === REPO_CATEGORY).length;

  const visible = useMemo(() => {
    if (active !== "All") return projects.filter((p) => p.category === active);
    return showRepos ? projects : projects.filter((p) => p.category !== REPO_CATEGORY);
  }, [active, projects, showRepos]);

  return (
    <div>
      <div role="tablist" aria-label={t.explorer.filterLabel} className="flex flex-wrap justify-center gap-2">
        {PROJECT_CATEGORIES.map((cat) => {
          const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
          if (count === 0) return null;
          const selected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(cat)}
              className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition ${
                selected ? "glass-pill-btn text-white" : "border border-white/15 text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {t.categories[cat] ?? cat} <span className="ml-1 text-xs text-gray-400">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={project} priority={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {collapseRepos && active === "All" && repoCount > 0 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowRepos((v) => !v)}
            aria-expanded={showRepos}
            className="glass-pill-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-95"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            {showRepos ? t.explorer.hideRepos : fmt(t.explorer.viewRepos, { n: repoCount })}
            <ChevronDown className={`h-4 w-4 transition-transform ${showRepos ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {t.explorer.openGithub}
          </a>
        </div>
      )}
    </div>
  );
}
