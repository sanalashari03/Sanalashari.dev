import Link from "next/link";
import type { CaseStudy } from "@/data/projects";
import { TechTag } from "./ui";
import { getDict } from "@/i18n/server";

/** Text-led case study card, matching the reference's "Client Case Studies" cards. */
export async function CaseStudyCard({ study }: { study: CaseStudy }) {
  const t = await getDict();
  return (
    <article className="glass-card flex h-full flex-col p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{study.categoryLabel}</p>
      <h3 className="dm-sans mt-3 text-lg font-bold leading-snug text-white md:text-xl">
        <Link href={`/case-studies/${study.slug}`} className="after:absolute after:inset-0">
          {study.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-gray-400">{study.summary}</p>
      <ul className="relative z-10 mt-4 flex flex-wrap gap-2" aria-label={t.common.technologies}>
        {study.technologies.slice(0, 4).map((t) => (
          <li key={t}>
            <TechTag>{t}</TechTag>
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-5 text-sm font-semibold text-white underline underline-offset-4">{t.common.readCaseStudy}</span>
    </article>
  );
}
