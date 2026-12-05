import { ArrowUpRight, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getGitHubRepositories, type GitHubRepoItem } from "@/data/github";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { ButtonLink, Container, TechTag } from "./ui";
import { Reveal } from "./Reveal";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/config";
import type { Dict } from "@/i18n/dict";

function RepoCard({ repo, d }: { repo: GitHubRepoItem; d: Dict }) {
  const tags = repo.languages?.length ? repo.languages : [repo.language];
  return (
    <article className="glass-card flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="dm-sans flex items-center gap-2 break-all text-base font-bold text-white md:text-lg">
          <FaGithub className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
          {repo.name}
        </h3>
        {repo.stars > 0 && (
          <span className="inline-flex shrink-0 items-center gap-1 text-xs text-gray-400" aria-label={fmt(d.common.stars, { n: repo.stars })}>
            <Star className="h-3.5 w-3.5" aria-hidden="true" /> {repo.stars}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-gray-400">{repo.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Languages and technologies">
        {tags.slice(0, 4).map((t) => (
          <li key={t}>
            <TechTag>{t}</TechTag>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-accent-soft">
          {d.common.sourceCode}
        </a>
        {repo.homepage && (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:text-accent-soft"
          >
            {d.common.liveDemo} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

/**
 * Public repositories pulled from the GitHub REST API at build time
 * (revalidated hourly, no token needed). Featured work and smaller
 * learning/experiment repos are shown separately.
 */
export async function GitHubSection({ limit }: { limit?: number }) {
  const repos = await getGitHubRepositories();
  const d = await getDict();
  const featured = repos.filter((r) => r.tier === "featured");
  const foundation = repos.filter((r) => r.tier === "foundation");
  const shown = limit ? featured.slice(0, limit) : featured;

  return (
    <Container id="github-projects" labelledBy="github-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="github-heading"
          eyebrow={d.github.eyebrow}
          outlineText={d.github.outline}
          solidText={d.github.solid}
          description={fmt(d.github.desc, { n: repos.length })}
        />
      </Reveal>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((repo, i) => (
          <li key={repo.name}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <RepoCard repo={repo} d={d} />
            </Reveal>
          </li>
        ))}
      </ul>

      {!limit && foundation.length > 0 && (
        <div className="mt-14">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{d.github.experiments}</h3>
          <ul className="mt-5 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
            {foundation.map((repo) => (
              <li key={repo.name} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:underline">
                    {repo.name}
                  </a>
                  <p className="text-sm text-gray-400">{repo.description}</p>
                </div>
                <span className="shrink-0 text-xs text-gray-400">{repo.language}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink href={PROFILE.links.github} external>
          <FaGithub className="h-4 w-4" aria-hidden="true" /> {d.github.viewAll}
        </ButtonLink>
        {limit && (
          <ButtonLink href="/projects#github-projects" variant="outline">
            {d.github.seeEvery}
          </ButtonLink>
        )}
      </div>
    </Container>
  );
}
