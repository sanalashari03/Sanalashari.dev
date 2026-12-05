import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, formatDate, readingTime, type ArticleBlock } from "@/data/articles";
import { PROFILE } from "@/data/profile";
import { getDict, getLocale } from "@/i18n/server";
import { fmt } from "@/i18n/config";
import { Container, TechTag } from "@/components/ui";
import { CtaBanner } from "@/components/CtaBanner";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/articles/${a.slug}` },
    openGraph: { type: "article", publishedTime: a.date, authors: [PROFILE.name], tags: a.tags },
  };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="dm-sans pt-6 text-xl font-bold text-white md:text-2xl">{block.text}</h2>;
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-6 marker:text-gray-500">
          {block.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-[13px] leading-relaxed text-gray-200">
          <code data-lang={block.lang}>{block.code}</code>
        </pre>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = ARTICLES.find((x) => x.slug === slug);
  if (!article) notFound();

  const t = await getDict();
  const locale = await getLocale();
  const more = ARTICLES.filter((x) => x.slug !== article.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Person", name: PROFILE.name, url: PROFILE.siteUrl },
    keywords: article.tags.join(", "),
    mainEntityOfPage: `${PROFILE.siteUrl}/articles/${article.slug}`,
  };

  return (
    <>
      <article>
        <Container as="div" className="pt-28 md:pt-36">
          <div className="mx-auto max-w-3xl">
            <Link href="/articles" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white">
              <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {t.pages.articles.all}
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">{article.category}</p>
            <h1 lang="en" dir="ltr" className="dm-sans mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">{article.title}</h1>
            <p className="mt-4 text-sm text-gray-400">
              {t.pages.articles.by} {PROFILE.name} · <time dateTime={article.date}>{formatDate(article.date, locale)}</time> ·{" "}
              {fmt(t.pages.articles.minRead, { n: readingTime(article) })}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.common.tags}>
              {article.tags.map((t) => (
                <li key={t}>
                  <TechTag>{t}</TechTag>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <Container as="div" className="py-10">
          <div lang="en" dir="ltr" className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-gray-300">
            {t.pages.articles.englishNote && (
              <p dir="auto" className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-gray-300">{t.pages.articles.englishNote}</p>
            )}
            <p className="text-lg text-gray-200">{article.excerpt}</p>
            {article.body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>

      {more.length > 0 && (
        <Container className="pb-10" labelledBy="more-articles">
          <div className="mx-auto max-w-3xl">
            <h2 id="more-articles" className="dm-sans text-xl font-bold uppercase tracking-widest text-white">
              <span className="text-outline">{t.common.more} </span>{t.pages.articles.more}
            </h2>
            <ul className="mt-6 space-y-4">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link href={`/articles/${m.slug}`} className="glass-card block p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">{m.category}</p>
                    <p className="dm-sans mt-2 font-bold text-white">{m.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      )}

      <CtaBanner />
    </>
  );
}
