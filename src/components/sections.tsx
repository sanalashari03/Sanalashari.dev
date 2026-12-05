import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Database,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  Quote,
  Server,
  Sparkles,
  Star,
  Wrench,
  Network,
  Cloud,
  Layers,
  Languages,
  TrendingUp,
  Rocket,
} from "lucide-react";
import { SiUpwork } from "react-icons/si";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import type { CapabilityItem } from "@/data/portfolio-content";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { fmt } from "@/i18n/config";
import {
  getCapabilities,
  getCaseStudies,
  getEngagements,
  getFaqs,
  getProcess,
  getProfile,
  getProjects,
  getServices,
  getSkillGroups,
} from "@/i18n/content";

/** Dictionary + localized data for the current visitor's language. */
async function ctx() {
  const locale = await getLocale();
  return {
    locale,
    d: DICT[locale],
    PROFILE: getProfile(locale),
    CASE_STUDIES: getCaseStudies(locale),
    ALL_PORTFOLIO_PROJECTS: getProjects(locale),
    CAPABILITIES: getCapabilities(locale),
    SKILL_GROUPS: getSkillGroups(locale),
    SERVICES: getServices(locale),
    WORK_PROCESS: getProcess(locale),
    FAQS: getFaqs(locale),
    VERIFIED_ENGAGEMENTS: getEngagements(locale),
  };
}
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "./SectionHeading";
import { CaseStudyCard } from "./CaseStudyCard";
import { ProjectsExplorer } from "./ProjectsExplorer";
import { FaqAccordion } from "./FaqAccordion";
import { Reveal } from "./Reveal";
import { ButtonLink, Container, TechTag } from "./ui";

/* ----------------------------------------------------------------------- */
/* About                                                                    */
/* ----------------------------------------------------------------------- */

export async function AboutSection({ full = false }: { full?: boolean }) {
  const { d, PROFILE } = await ctx();
  const pillars = d.about.pillars;

  return (
    <Container id="about" labelledBy="about-heading" className="py-14 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading id="about-heading" align="left" eyebrow={d.about.eyebrow} outlineText={d.about.outline} solidText={d.about.solid} />
          <p className="mt-6 leading-relaxed text-gray-300">{PROFILE.aboutLead}</p>
          <p className="mt-4 leading-relaxed text-gray-400">{PROFILE.aboutPhilosophy}</p>
          {full && (
            <p className="mt-4 leading-relaxed text-gray-400">
              {d.about.fullExtra}
            </p>
          )}
          <div className="mt-7 flex flex-wrap gap-4">
            {full ? (
              <ButtonLink href={PROFILE.resumePdf} external>
                {d.common.downloadResume}
              </ButtonLink>
            ) : (
              <ButtonLink href="/about">{d.about.more}</ButtonLink>
            )}
            <ButtonLink href="/experience" variant="outline">
              {d.about.experience}
            </ButtonLink>
          </div>
        </Reveal>

        <ul className="grid gap-4">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08}>
                <div className="glass-card p-6">
                  <h3 className="dm-sans text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Case studies + featured projects                                         */
/* ----------------------------------------------------------------------- */

export async function CaseStudiesSection({ limit = 3 }: { limit?: number }) {
  const { d, CASE_STUDIES } = await ctx();
  const studies = CASE_STUDIES.slice(0, limit);
  return (
    <Container id="case-studies" labelledBy="case-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="case-heading"
          eyebrow={d.caseSection.eyebrow}
          outlineText={d.caseSection.outline}
          solidText={d.caseSection.solid}
          description={d.caseSection.desc}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studies.map((s, i) => (
          <li key={s.slug}>
            <Reveal delay={i * 0.08} className="h-full">
              <CaseStudyCard study={s} />
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <ButtonLink href="/case-studies" variant="outline">
          {fmt(d.caseSection.viewAll, { n: CASE_STUDIES.length })} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Container>
  );
}

export async function FeaturedProjectsSection() {
  const { d, ALL_PORTFOLIO_PROJECTS } = await ctx();
  return (
    <Container id="projects" labelledBy="featured-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="featured-heading"
          eyebrow={d.featured.eyebrow}
          outlineText={d.featured.outline}
          solidText={d.featured.solid}
          description={fmt(d.featured.desc, { n: ALL_PORTFOLIO_PROJECTS.length })}
        />
      </Reveal>
      <div className="mt-10">
        <ProjectsExplorer projects={ALL_PORTFOLIO_PROJECTS} collapseRepos />
      </div>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Capabilities ("What I Build")                                            */
/* ----------------------------------------------------------------------- */

const CAPABILITY_ICONS: Record<CapabilityItem["icon"], typeof Code2> = {
  fullstack: Code2,
  ai: Sparkles,
  api: Network,
  architecture: LayoutDashboard,
};

export async function CapabilitiesSection() {
  const { d, CAPABILITIES } = await ctx();
  return (
    <Container id="what-i-build" labelledBy="build-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="build-heading"
          align="left"
          eyebrow={d.capabilities.eyebrow}
          outlineText={d.capabilities.outline}
          solidText={d.capabilities.solid}
          description={d.capabilities.desc}
        />
      </Reveal>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {CAPABILITIES.map((c, i) => {
          const Icon = CAPABILITY_ICONS[c.icon];
          return (
            <li key={c.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="glass-card h-full p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05]">
                    <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </span>
                  <h3 className="dm-sans mt-5 text-lg font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{c.description}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <ButtonLink href="/services">{d.capabilities.explore}</ButtonLink>
        <Link href="/projects" className="text-sm font-semibold text-white underline underline-offset-4">
          {d.capabilities.viewSelected}
        </Link>
      </div>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Skills                                                                   */
/* ----------------------------------------------------------------------- */

const SKILL_GROUP_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  "ai-engineering": Bot,
  cloud: Cloud,
  tools: Wrench,
};

export async function SkillsSection() {
  const { d, SKILL_GROUPS } = await ctx();
  return (
    <Container id="skills" labelledBy="skills-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="skills-heading"
          eyebrow={d.skills.eyebrow}
          outlineText={d.skills.outline}
          solidText={d.skills.solid}
          description={d.skills.desc}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => {
          const Icon = SKILL_GROUP_ICONS[g.id] ?? Code2;
          return (
            <li key={g.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="glass-card h-full p-6">
                  <h3 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gray-300">
                    <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                    {g.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s.name}
                        dir="auto"
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-sm text-gray-200 transition hover:border-white/30 hover:bg-white/10"
                      >
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Experience                                                               */
/* ----------------------------------------------------------------------- */

export async function ExperienceSection({ showEducation = false }: { showEducation?: boolean }) {
  const { d, PROFILE, VERIFIED_ENGAGEMENTS } = await ctx();
  return (
    <Container id="experience" labelledBy="experience-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="experience-heading"
          eyebrow={d.experience.eyebrow}
          outlineText={d.experience.outline}
          solidText={d.experience.solid}
          description={d.experience.desc}
        />
      </Reveal>

      <ol className="relative mx-auto mt-12 max-w-4xl space-y-8 border-s border-white/15 ps-6 md:ps-10">
        {PROFILE.experiences.map((exp, i) => (
          <li key={exp.id} className="relative">
            <span aria-hidden="true" className="absolute -start-[31px] top-7 h-3 w-3 rounded-full border-2 border-white/60 bg-canvas md:-start-[47px]" />
            <Reveal delay={i * 0.06}>
              <article className="glass-card p-6 md:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="dm-sans text-lg font-bold text-white md:text-xl">{exp.role}</h3>
                    <p className="mt-1 font-medium text-gray-300">
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </p>
                  </div>
                  <div className="shrink-0 text-sm text-gray-400 sm:text-end">
                    <p className="flex items-center gap-1.5 sm:justify-end">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <bdi dir="ltr">{exp.duration}</bdi>
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.location}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">{exp.summary}</p>
                <ul className="mt-4 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-gray-400 marker:text-gray-600">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={d.common.technologies}>
                  {exp.stack.map((s) => (
                    <li key={s}>
                      <TechTag>{s}</TechTag>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
        {VERIFIED_ENGAGEMENTS.map((e) => (
          <a
            key={e.id}
            href={e.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card block p-5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400">{e.context}</p>
            <p className="mt-2 font-semibold text-white">{e.title}</p>
            <p className="mt-2 text-xs text-gray-400">
              {e.location} · {e.period}
            </p>
            <span className="mt-3 inline-block text-xs font-semibold text-white underline underline-offset-4">{e.verifyLabel}</span>
          </a>
        ))}
      </div>

      {showEducation && (
        <div className="mx-auto mt-16 max-w-4xl">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" /> {d.experience.education}
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {PROFILE.education.map((ed) => (
              <li key={ed.id} className="glass-card p-6">
                <p className="dm-sans font-bold text-white">{ed.degree}</p>
                <p className="mt-1 text-sm text-gray-300">{ed.institution}</p>
                <p className="mt-1 text-xs text-gray-400">
                  {ed.location} · <bdi dir="ltr">{ed.duration}</bdi>
                </p>
                <p className="mt-3 text-sm text-gray-400">{ed.details}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Services                                                                 */
/* ----------------------------------------------------------------------- */

export async function ServicesSection({ limit }: { limit?: number }) {
  const { d, SERVICES } = await ctx();
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <Container id="services" labelledBy="services-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="services-heading"
          eyebrow={d.servicesSection.eyebrow}
          outlineText={d.servicesSection.outline}
          solidText={d.servicesSection.solid}
          description={d.servicesSection.desc}
        />
      </Reveal>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <li key={s.slug}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <Link href={`/services/${s.slug}`} className="glass-card group flex h-full flex-col p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">{s.eyebrow}</p>
                <h3 className="dm-sans mt-3 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{s.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-white">
                  {d.common.learnMore}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      {limit && limit < SERVICES.length && (
        <div className="mt-10 text-center">
          <ButtonLink href="/services" variant="outline">
            {fmt(d.servicesSection.all, { n: SERVICES.length })} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </ButtonLink>
        </div>
      )}
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Process                                                                  */
/* ----------------------------------------------------------------------- */

export async function ProcessSection() {
  const { d, WORK_PROCESS } = await ctx();
  return (
    <Container id="process" labelledBy="process-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="process-heading"
          eyebrow={d.process.eyebrow}
          outlineText={d.process.outline}
          solidText={d.process.solid}
          description={d.process.desc}
        />
      </Reveal>
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WORK_PROCESS.map((step, i) => (
          <li key={step.step} className="relative">
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <div className="glass-card h-full p-6">
                <span className="dm-sans text-outline text-4xl font-bold">{step.step}</span>
                <h3 className="dm-sans mt-4 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.description}</p>
              </div>
            </Reveal>
            {i < WORK_PROCESS.length - 1 && (i + 1) % 3 !== 0 && (
              <span aria-hidden="true" className="absolute -end-[18px] top-1/2 hidden -translate-y-1/2 text-xl text-gray-500 lg:block">
                <span className="inline-block rtl:-scale-x-100">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Testimonials — genuine reviews only                                      */
/* ----------------------------------------------------------------------- */

export async function TestimonialsSection() {
  const { d, PROFILE, locale } = await ctx();
  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("");
  const when = (iso?: string) =>
    iso
      ? new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "ar" ? "ar-AE" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" })
      : "";

  return (
    <Container id="testimonials" labelledBy="testimonials-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="testimonials-heading"
          eyebrow={d.testimonials.eyebrow}
          outlineText={d.testimonials.outline}
          solidText={d.testimonials.solid}
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <ul className="grid gap-6">
          {TESTIMONIALS.map((t, i) => (
            <li key={`${t.client}-${i}`}>
              <Reveal delay={i * 0.08} className="h-full">
                <figure className="glass-card relative flex h-full flex-col p-7 md:p-9">
                  <Quote className="h-10 w-10 text-white/20 rtl:-scale-x-100" aria-hidden="true" />
                  {t.rating && (
                    <div className="mt-3 flex gap-0.5" aria-label={fmt(d.testimonials.rating, { n: t.rating })}>
                      {Array.from({ length: t.rating }).map((_, n) => (
                        <Star key={n} className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden="true" />
                      ))}
                    </div>
                  )}
                  <blockquote lang="en" dir="ltr" className="mt-5 flex-1 whitespace-pre-line text-lg leading-relaxed text-gray-100 md:text-xl">
                    {t.quote}
                  </blockquote>
                  {t.project && <p className="mt-5 text-sm text-gray-400">— {t.project[locale]}</p>}
                  <figcaption className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="dm-sans inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1f5f66] to-[#0d2a33] text-sm font-bold text-white ring-1 ring-white/15"
                      >
                        {initials(t.client)}
                      </span>
                      <div className="min-w-0">
                        <p dir="ltr" className="font-semibold text-white">{t.client}</p>
                        {t.role && (
                          <p dir="ltr" className="line-clamp-2 text-xs leading-relaxed text-gray-400">
                            {t.role}
                          </p>
                        )}
                        {(t.relation || t.date) && (
                          <p className="mt-1 text-xs text-gray-500">
                            {[t.relation?.[locale], when(t.date)].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                    </div>
                    {t.sourceUrl ? (
                      <a
                        href={t.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#0A66C2]/50 bg-[#0A66C2]/15 px-3 py-1.5 text-xs font-semibold text-[#9cc8f5] transition hover:bg-[#0A66C2]/25 sm:self-center"
                      >
                        {t.source === "LinkedIn" && <FaLinkedin className="h-3.5 w-3.5" aria-hidden="true" />}
                        {t.source === "Upwork" && <SiUpwork className="h-3.5 w-3.5" aria-hidden="true" />}
                        {fmt(d.testimonials.verified, { source: t.source })}
                      </a>
                    ) : (
                      <p className="text-xs text-emerald-300">{fmt(d.testimonials.verified, { source: t.source })}</p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="h-full">
          <aside className="glass-card flex h-full flex-col justify-center p-7 text-center md:p-8">
            <div className="flex justify-center gap-3" aria-hidden="true">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A66C2]/20 text-[#9cc8f5]">
                <FaLinkedin className="h-5 w-5" />
              </span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14a800]/15 text-[#7ee07a]">
                <SiUpwork className="h-5 w-5" />
              </span>
            </div>
            <h3 className="dm-sans mt-5 text-xl font-bold text-white">{d.testimonials.sideTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{d.testimonials.empty}</p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={PROFILE.links.linkedin} external>
                {d.testimonials.linkedinCta}
              </ButtonLink>
              <ButtonLink href={PROFILE.links.upwork} external variant="outline">
                {d.testimonials.cta}
              </ButtonLink>
            </div>
          </aside>
        </Reveal>
      </div>
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* FAQ                                                                      */
/* ----------------------------------------------------------------------- */

export async function FaqSection() {
  const { d, FAQS } = await ctx();
  return (
    <Container id="faq" labelledBy="faq-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="faq-heading"
          eyebrow={d.faq.eyebrow}
          outlineText={d.faq.outline}
          solidText={d.faq.solid}
          description={d.faq.desc}
        />
      </Reveal>
      <FaqAccordion items={FAQS} />
    </Container>
  );
}

/* ----------------------------------------------------------------------- */
/* Why clients choose me — conversion section                               */
/* ----------------------------------------------------------------------- */

const WHY_ICONS = [Layers, Languages, TrendingUp, Rocket];

export async function WhySection() {
  const { d, PROFILE } = await ctx();
  return (
    <Container id="why" labelledBy="why-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading id="why-heading" eyebrow={d.why.eyebrow} outlineText={d.why.outline} solidText={d.why.solid} description={d.why.desc} />
      </Reveal>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {d.why.items.map((item, i) => {
          const Icon = WHY_ICONS[i] ?? Sparkles;
          return (
            <li key={item.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <div className="glass-card flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="dm-sans text-outline text-3xl font-bold opacity-60">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="dm-sans mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal delay={0.15}>
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-r from-[#0f2a31] via-[#0c1d24] to-[#0b1118] p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <div aria-hidden="true" className="glow-a pointer-events-none absolute -end-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(110,196,204,0.25),transparent_65%)]" />
          <p className="relative max-w-xl text-base leading-relaxed text-gray-200 md:text-lg">{d.why.note}</p>
          <div className="relative mt-5 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
            <ButtonLink href="/contact">
              {d.why.primary} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </ButtonLink>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#25D366]/20"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              {d.why.whatsapp}
            </a>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
