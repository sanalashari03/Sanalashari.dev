import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { getDict } from "@/i18n/server";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export async function CtaBanner(props: CtaBannerProps) {
  const t = await getDict();
  const {
    title = t.cta.title,
    description = t.cta.description,
    primaryHref = "/contact",
    primaryLabel = t.cta.primary,
    secondaryHref = "/case-studies",
    secondaryLabel = t.cta.secondary,
  } = props;
  return (
    <div className="mx-auto max-w-screen-2xl px-5 py-8 md:px-10 lg:px-32">
      <section
        aria-labelledby="contact-cta-heading"
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 text-center backdrop-blur-md [box-shadow:inset_0_1px_0_rgba(255,255,255,0.1)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(520px_circle_at_50%_0%,rgba(255,255,255,0.07),transparent_48%)] before:content-[''] md:p-10"
      >
        <h2 id="contact-cta-heading" className="dm-sans text-xl font-bold text-white md:text-2xl">
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-gray-300">
          {description}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href={primaryHref}
            className="btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {secondaryLabel}
          </Link>
        </div>

        <nav
          aria-label={t.cta.otherWays}
          className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2"
        >
          <a
            href={PROFILE.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm text-sm text-gray-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            {t.cta.upwork}
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm text-sm text-gray-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            {t.cta.github}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-sm text-sm text-gray-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            {t.cta.email}
          </a>
        </nav>
      </section>
    </div>
  );
}
