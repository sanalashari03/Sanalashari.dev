import type { Locale } from "./config";
import { PROFILE } from "@/data/profile";
import { ALL_PORTFOLIO_PROJECTS, CASE_STUDIES, type CaseStudy, type PortfolioProject } from "@/data/projects";
import {
  CAPABILITIES,
  FAQS,
  SERVICES,
  SKILL_GROUPS,
  VERIFIED_ENGAGEMENTS,
  WORK_PROCESS,
} from "@/data/portfolio-content";
import {
  AR_CAPABILITIES,
  AR_EDUCATION,
  AR_ENGAGEMENTS,
  AR_EXPERIENCE,
  AR_FAQS,
  AR_PROCESS,
  AR_PROFILE,
  AR_SERVICES,
  AR_SKILL_GROUPS,
  AR_SKILL_NAMES,
} from "./ar/site";
import { AR_PROJECTS } from "./ar/projects";
import { AR_CASE_STUDIES } from "./ar/case-studies";

/**
 * Localized views of the site data. English returns the source data unchanged;
 * Arabic overlays the translations from ./ar on top of it (anything without a
 * translation falls back to English, so nothing ever disappears).
 */

export function getProfile(l: Locale): typeof PROFILE {
  if (l === "en") return PROFILE;
  const { proofStatLabels, proofStatValues, ...text } = AR_PROFILE;
  return {
    ...PROFILE,
    ...text,
    proofStats: PROFILE.proofStats.map((s, i) => ({
      ...s,
      value: proofStatValues[i] ?? s.value,
      label: proofStatLabels[i] ?? s.label,
    })),
    experiences: PROFILE.experiences.map((e) => ({ ...e, ...AR_EXPERIENCE[e.id] })),
    education: PROFILE.education.map((e) => ({ ...e, ...AR_EDUCATION[e.id] })),
  };
}

export function getProjects(l: Locale): PortfolioProject[] {
  if (l === "en") return ALL_PORTFOLIO_PROJECTS;
  return ALL_PORTFOLIO_PROJECTS.map((p) => ({ ...p, ...AR_PROJECTS[p.slug] }));
}

export function getCaseStudies(l: Locale): CaseStudy[] {
  if (l === "en") return CASE_STUDIES;
  return CASE_STUDIES.map((c) => ({ ...c, ...AR_CASE_STUDIES[c.slug] }));
}

export function getServices(l: Locale) {
  if (l === "en") return SERVICES;
  return SERVICES.map((s) => ({ ...s, ...AR_SERVICES[s.slug] }));
}

export function getFaqs(l: Locale) {
  if (l === "en") return FAQS;
  return FAQS.map((f, i) => AR_FAQS[i] ?? f);
}

export function getProcess(l: Locale) {
  if (l === "en") return WORK_PROCESS;
  return WORK_PROCESS.map((p) => ({ ...p, ...AR_PROCESS[p.step] }));
}

export function getCapabilities(l: Locale) {
  if (l === "en") return CAPABILITIES;
  return CAPABILITIES.map((c) => ({ ...c, ...AR_CAPABILITIES[c.id] }));
}

export function getSkillGroups(l: Locale) {
  if (l === "en") return SKILL_GROUPS;
  return SKILL_GROUPS.map((g) => ({
    ...g,
    title: AR_SKILL_GROUPS[g.id] ?? g.title,
    items: g.items.map((i) => ({ ...i, name: AR_SKILL_NAMES[i.name] ?? i.name })),
  }));
}

export function getEngagements(l: Locale) {
  if (l === "en") return VERIFIED_ENGAGEMENTS;
  return VERIFIED_ENGAGEMENTS.map((e) => ({ ...e, ...AR_ENGAGEMENTS[e.id] }));
}
