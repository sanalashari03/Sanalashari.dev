import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/portfolio-content";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { getProjects, getServices } from "@/i18n/content";
import { ButtonLink, Container, TechTag } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/CtaBanner";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="glass-card p-6">
      <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-sm leading-relaxed text-gray-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const d = DICT[locale];
  const service = getServices(locale).find((s) => s.slug === slug);
  if (!service) notFound();

  // Show projects that share technology with this service.
  const examples = getProjects(locale)
    .filter((p) => p.technologies.some((tech) => service.stack.includes(tech)))
    .slice(0, 3);

  return (
    <>
      <Container as="div" className="pt-28 md:pt-36">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {d.servicePage.all}
        </Link>
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{service.eyebrow}</p>
          <h1 className="dm-sans mt-4 text-3xl font-bold text-white md:text-4xl">{service.title}</h1>
          <p className="mt-5 leading-relaxed text-gray-300">{service.summary}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label={d.servicePage.stack}>
            {service.stack.map((t) => (
              <li key={t}>
                <TechTag>{t}</TechTag>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">{d.servicePage.discuss}</ButtonLink>
            <ButtonLink href="/projects" variant="outline">
              {d.servicePage.seeProjects}
            </ButtonLink>
          </div>
        </div>
      </Container>

      <Container as="div" className="py-14">
        <div className="grid gap-6 lg:grid-cols-3">
          <ListCard title={d.servicePage.who} items={service.whoThisIsFor} />
          <ListCard title={d.servicePage.problems} items={service.problemsSolved} />
          <ListCard title={d.servicePage.get} items={service.deliverables} />
        </div>
      </Container>

      {examples.length > 0 && (
        <Container className="pb-10" labelledBy="examples-heading">
          <h2 id="examples-heading" className="dm-sans text-xl font-bold uppercase tracking-widest text-white">
            <span className="text-outline">{d.servicePage.relatedOutline} </span>{d.servicePage.related}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((p) => (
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
