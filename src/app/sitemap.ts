import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { ALL_PORTFOLIO_PROJECTS, CASE_STUDIES } from "@/data/projects";
import { SERVICES } from "@/data/portfolio-content";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PROFILE.siteUrl;
  const now = new Date();
  const staticPages = ["", "/about", "/projects", "/case-studies", "/services", "/skills", "/experience", "/articles", "/contact"];

  return [
    ...staticPages.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...ALL_PORTFOLIO_PROJECTS.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: now, priority: 0.6 })),
    ...CASE_STUDIES.map((c) => ({ url: `${base}/case-studies/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...ARTICLES.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date(a.date), priority: 0.6 })),
    ...SERVICES.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
