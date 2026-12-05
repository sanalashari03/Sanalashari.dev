export interface GitHubRepoItem {
  name: string;
  description: string;
  language: string;
  languages?: string[];
  htmlUrl: string;
  homepage?: string;
  tier: "featured" | "foundation";
  updatedAt: string;
  stars: number;
}

export const FALLBACK_GITHUB_REPOS: GitHubRepoItem[] = [
  {
    name: "dubai-landscaping-website",
    description:
      "Luxury UAE landscaping platform featuring interactive before/after sliders, Swiper galleries, and quote workflows built with React 19, TypeScript, Material UI, and Tailwind CSS.",
    language: "TypeScript",
    languages: ["TypeScript", "React 19", "Tailwind CSS", "Material UI"],
    htmlUrl: "https://github.com/sanalashari03/dubai-landscaping-website",
    homepage: "https://dubai-landscaping-website.vercel.app",
    tier: "featured",
    updatedAt: "2026-10-28T16:51:03Z",
    stars: 0,
  },
  {
    name: "Healthcare-Management-Professional-Portal-Dashboard",
    description:
      "Dual-portal healthcare facility management and professional shift tracking dashboard built with React 19, Vite, Framer Motion, and Recharts.",
    language: "JavaScript",
    languages: ["JavaScript", "React 19", "Framer Motion", "Recharts"],
    htmlUrl:
      "https://github.com/sanalashari03/Healthcare-Management-Professional-Portal-Dashboard",
    homepage: "https://healthcare-management-professional.vercel.app",
    tier: "featured",
    updatedAt: "2026-04-15T10:28:59Z",
    stars: 1,
  },
  {
    name: "ovatify-music-platform",
    description:
      "Modern music creation and management platform built with Laravel, Blade, React, and MySQL featuring AI-powered track creation, investments, and a beats/vocals marketplace.",
    language: "Blade / PHP",
    languages: ["Laravel", "PHP", "Blade", "React", "MySQL"],
    htmlUrl: "https://github.com/sanalashari03/ovatify-music-platform",
    tier: "featured",
    updatedAt: "2026-05-14T10:10:27Z",
    stars: 0,
  },
  {
    name: "national-auto-parts",
    description:
      "Official web application for National Auto Parts Co. (NAPCO), a UAE Land Rover parts specialist since 1963. Built with React, Vite, and Tailwind CSS.",
    language: "JavaScript",
    languages: ["JavaScript", "React", "Tailwind CSS", "Vite"],
    htmlUrl: "https://github.com/sanalashari03/national-auto-parts",
    homepage: "https://deepskyblue-spider-361301.hostingersite.com/",
    tier: "featured",
    updatedAt: "2026-06-24T11:32:58Z",
    stars: 0,
  },
  {
    name: "FleetOps-VMS",
    description:
      "Vehicle Management & Live Tracking System built with PHP (CodeIgniter), MySQL RBAC & trip logic, Bootstrap, jQuery, and Leaflet.js geofencing maps.",
    language: "PHP / JavaScript",
    languages: ["PHP", "CodeIgniter", "MySQL", "Leaflet.js", "Bootstrap"],
    htmlUrl: "https://github.com/sanalashari03/FleetOps-VMS",
    tier: "featured",
    updatedAt: "2026-03-24T17:47:24Z",
    stars: 0,
  },
  {
    name: "alsaadi-scrap-ts",
    description:
      "TypeScript + React business platform for Al Saadi Scrap across the UAE, delivering sustainable scrap management, gallery, and quote inquiry workflows.",
    language: "TypeScript",
    languages: ["TypeScript", "React", "Tailwind CSS", "Vite"],
    htmlUrl: "https://github.com/sanalashari03/alsaadi-scrap-ts",
    homepage: "https://alsaadi-scrap-ts.vercel.app",
    tier: "featured",
    updatedAt: "2025-10-14T11:16:39Z",
    stars: 0,
  },
  {
    name: "personal-portfolio",
    description:
      "Full-stack personal portfolio built with React, TypeScript, Express, Drizzle ORM, SQLite, and REST API endpoints for projects, skills, and experience.",
    language: "TypeScript",
    languages: ["TypeScript", "React", "Express", "Drizzle ORM"],
    htmlUrl: "https://github.com/sanalashari03/personal-portfolio",
    homepage: "https://personal-portfolio-five-ivory-50.vercel.app/",
    tier: "featured",
    updatedAt: "2026-07-13T19:44:18Z",
    stars: 0,
  },
  {
    name: "website",
    description:
      "TypeScript pnpm monorepo workspace containing an Express 5 API server, PostgreSQL + Drizzle schema, Orval OpenAPI client codegen, and Habibi POS frontend artifacts.",
    language: "TypeScript",
    languages: ["TypeScript", "Express 5", "PostgreSQL", "Drizzle ORM"],
    htmlUrl: "https://github.com/sanalashari03/website",
    tier: "featured",
    updatedAt: "2026-07-03T11:51:53Z",
    stars: 0,
  },
  {
    name: "Sanalashari.dev",
    description:
      "Source repository for this personal portfolio platform — Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    language: "TypeScript",
    languages: ["Next.js", "TypeScript", "Tailwind CSS"],
    htmlUrl: "https://github.com/sanalashari03/Sanalashari.dev",
    tier: "foundation",
    updatedAt: "2026-11-24T18:38:23Z",
    stars: 0,
  },
  {
    name: "BLOGAR_App",
    description:
      "Next.js blog frontend exploration project built to practice modern React component patterns and routing.",
    language: "JavaScript / Next.js",
    languages: ["Next.js", "React"],
    htmlUrl: "https://github.com/sanalashari03/BLOGAR_App",
    tier: "foundation",
    updatedAt: "2026-01-29T09:33:12Z",
    stars: 0,
  },
  {
    name: "Nature-website",
    description:
      "Multi-page PHP & MySQL dynamic blog and CMS website featuring authentication, post management, comments, and feedback modules.",
    language: "PHP",
    languages: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    htmlUrl: "https://github.com/sanalashari03/Nature-website",
    tier: "foundation",
    updatedAt: "2025-10-07T18:50:12Z",
    stars: 0,
  },
  {
    name: "CRUD_application",
    description:
      "Laravel full-stack Create, Read, Update, and Delete foundation project demonstrating Eloquent ORM, routing, and Blade templates.",
    language: "PHP",
    languages: ["PHP", "Laravel", "Blade", "MySQL"],
    htmlUrl: "https://github.com/sanalashari03/CRUD_application",
    tier: "foundation",
    updatedAt: "2025-09-24T11:54:50Z",
    stars: 0,
  },
  {
    name: "react-first-project",
    description:
      "Introductory React + Vite learning repository exploring JSX composition and component state.",
    language: "JavaScript",
    languages: ["JavaScript", "React", "Vite"],
    htmlUrl: "https://github.com/sanalashari03/react-first-project",
    tier: "foundation",
    updatedAt: "2025-10-07T09:21:30Z",
    stars: 0,
  },
];

const FEATURED_REPO_NAMES = new Set([
  "dubai-landscaping-website",
  "Healthcare-Management-Professional-Portal-Dashboard",
  "ovatify-music-platform",
  "national-auto-parts",
  "FleetOps-VMS",
  "alsaadi-scrap-ts",
  "personal-portfolio",
  "website",
]);

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  stargazers_count: number;
  updated_at: string;
}

/**
 * Fetches public repositories from GitHub with 1-hour ISR caching and merges
 * verified fallback descriptions/live URLs where repositories lack metadata.
 */
export async function getGitHubRepositories(): Promise<GitHubRepoItem[]> {
  const fallbackMap = new Map(FALLBACK_GITHUB_REPOS.map((r) => [r.name, r]));

  try {
    const res = await fetch(
      "https://api.github.com/users/sanalashari03/repos?per_page=100&sort=updated",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Sanalashari.dev-Portfolio",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return FALLBACK_GITHUB_REPOS;
    }

    const rawRepos = (await res.json()) as RawGitHubRepo[];
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return FALLBACK_GITHUB_REPOS;
    }

    return rawRepos
      .filter((repo) => !repo.fork)
      .map((repo) => {
        const curated = fallbackMap.get(repo.name);
        return {
          name: repo.name,
          description:
            repo.description?.trim() ||
            curated?.description ||
            "Public software repository on GitHub.",
          language: repo.language || curated?.language || "TypeScript",
          languages: curated?.languages,
          htmlUrl: repo.html_url,
          homepage:
            repo.homepage && repo.homepage.trim().length > 0
              ? repo.homepage.trim()
              : curated?.homepage,
          tier: FEATURED_REPO_NAMES.has(repo.name) ? "featured" : "foundation",
          updatedAt: repo.updated_at,
          stars: repo.stargazers_count ?? 0,
        } satisfies GitHubRepoItem;
      });
  } catch {
    return FALLBACK_GITHUB_REPOS;
  }
}
