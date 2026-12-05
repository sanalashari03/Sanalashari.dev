import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { CASE_STUDIES } from "@/data/projects";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { getCaseStudies, getProjects } from "@/i18n/content";
import { ButtonLink, Container, TechTag } from "@/components/ui";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CtaBanner } from "@/components/CtaBanner";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
    openGraph: { type: "article", images: [{ url: study.image }] },
  };
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="glass-card p-6 md:p-8" aria-labelledby={`cs-${n}`}>
      <p className="dm-sans text-outline text-2xl font-bold">{String(n).padStart(2, "0")}</p>
      <h2 id={`cs-${n}`} className="dm-sans mt-2 text-xl font-bold uppercase tracking-widest text-white">
        {title}
      </h2>
      <div className="mt-5 text-sm leading-relaxed text-gray-300 md:text-base">{children}</div>
    </section>
  );
}

function Bullets({ items, numbered }: { items: string[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={`space-y-3 ps-5 ${numbered ? "list-decimal" : "list-disc"} marker:text-gray-500`}>
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </List>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = DICT[locale];
  const studies = getCaseStudies(locale);
  const study = studies.find((c) => c.slug === slug);
  if (!study) notFound();

  const features = getProjects(locale).find((p) => p.caseStudySlug === study.slug)?.features ?? [];
  const others = studies.filter((c) => c.slug !== study.slug).slice(0, 3);
  const facts = [
    { label: t.casePage.focus, value: study.focus },
    { label: t.casePage.coreStack, value: study.coreStack },
    { label: t.casePage.engagement, value: study.engagementType },
    { label: t.casePage.industry, value: study.industry },
  ];

  return (
    <article>
      <Container as="div" className="pt-28 md:pt-36">
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {t.casePage.all}
        </Link>
        <div className="mx-auto mt-6 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{study.categoryLabel}</p>
          <h1 className="dm-sans mt-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{study.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-gray-300">{study.summary}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            {study.liveUrl && (
              <ButtonLink href={study.liveUrl} external>
                {t.common.visitLive} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </ButtonLink>
            )}
            {study.githubUrl && (
              <ButtonLink href={study.githubUrl} external variant="outline">
                <FaGithub className="h-4 w-4" aria-hidden="true" /> {t.common.sourceCode}
              </ButtonLink>
            )}
          </div>
        </div>

        <dl className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="glass-card p-4 text-center">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">{f.label}</dt>
              <dd className="mt-1.5 text-sm font-semibold text-white">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="glass-card mx-auto mt-10 max-w-5xl overflow-hidden">
          <div className="relative aspect-[16/9]">
            <Image src={study.image} alt={`${study.title} — screenshot`} fill priority sizes="(min-width:1024px) 960px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </Container>

      <Container as="div" className="py-14">
        <div className="mx-auto grid max-w-4xl gap-6">
          <Section n={1} title={t.casePage.overview}>
            <p>{study.summary}</p>
          </Section>
          <Section n={2} title={t.casePage.context}>
            <p>
              <strong className="text-white">{t.casePage.contextIndustry}:</strong> {study.industry}.{" "}
              <strong className="text-white">{t.casePage.contextEngagement}:</strong> {study.engagementType} — {study.engagementLabel}{" "}
              {t.casePage.contextFocus} {study.focus}.
            </p>
          </Section>
          <Section n={3} title={t.casePage.challenges}>
            <Bullets items={study.challenge} />
          </Section>
          <Section n={4} title={t.casePage.responsibilities}>
            <p>{study.role}</p>
          </Section>
          <Section n={5} title={t.casePage.approach}>
            <Bullets items={study.approach} />
          </Section>
          <Section n={6} title={t.casePage.tech}>
            <ul className="flex flex-wrap gap-2" aria-label={t.common.technologies}>
              {study.technologies.map((t) => (
                <li key={t}>
                  <TechTag>{t}</TechTag>
                </li>
              ))}
            </ul>
          </Section>
          {features.length > 0 && (
            <Section n={7} title={t.casePage.features}>
              <Bullets items={features} />
            </Section>
          )}
          <Section n={features.length > 0 ? 8 : 7} title={t.casePage.implementation}>
            <Bullets items={study.contributions} numbered />
          </Section>
          <Section n={features.length > 0 ? 9 : 8} title={t.casePage.outcome}>
            <Bullets items={study.outcome} />
          </Section>
        </div>
      </Container>

      {others.length > 0 && (
        <Container className="pb-10" labelledBy="more-cs">
          <h2 id="more-cs" className="dm-sans text-xl font-bold uppercase tracking-widest text-white">
            <span className="text-outline">{t.common.more} </span>{t.casePage.more}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <CaseStudyCard study={s} />
              </li>
            ))}
          </ul>
        </Container>
      )}

      <CtaBanner />
    </article>
  );
}
