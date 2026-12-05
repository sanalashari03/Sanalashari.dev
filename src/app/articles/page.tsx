import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/Reveal";
import { Container, TechTag } from "@/components/ui";
import { ARTICLES, formatDate, readingTime } from "@/data/articles";
import { getDict, getLocale } from "@/i18n/server";
import { fmt } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Technical articles by Sana Lashari on Next.js, AI engineering, LLM security, GA4 analytics, SEO, CI/CD and production deployment.",
  alternates: { canonical: "/articles" },
};

export default async function ArticlesPage() {
  const t = await getDict();
  const locale = await getLocale();
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        eyebrow={t.pages.articles.eyebrow}
        outlineText={t.pages.articles.outline}
        solidText={t.pages.articles.solid}
        description={t.pages.articles.desc}
      >
        {t.pages.articles.englishNote && (
          <p className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-gray-300">{t.pages.articles.englishNote}</p>
        )}
      </PageHero>
      <Container className="py-10" labelledBy="articles-list">
        <h2 id="articles-list" className="sr-only">
          {t.pages.articles.all}
        </h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <li key={a.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article lang="en" dir="ltr" className="glass-card group flex h-full flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{a.category}</p>
                  <h3 className="dm-sans mt-3 text-lg font-bold leading-snug text-white md:text-xl">
                    <Link href={`/articles/${a.slug}`} className="after:absolute after:inset-0">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-gray-400">
                    <time dateTime={a.date}>{formatDate(a.date, locale)}</time> · {fmt(t.pages.articles.minRead, { n: readingTime(a) })}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{a.excerpt}</p>
                  <ul className="relative z-10 mt-4 flex flex-wrap gap-2" aria-label={t.common.tags}>
                    {a.tags.slice(0, 4).map((t) => (
                      <li key={t}>
                        <TechTag>{t}</TechTag>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-white">
                    {t.pages.articles.read}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBanner />
    </>
  );
}
