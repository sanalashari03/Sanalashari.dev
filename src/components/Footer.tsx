import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { getDict, getLocale } from "@/i18n/server";
import { getProfile, getServices } from "@/i18n/content";
import { SocialLinks } from "./SocialLinks";

export async function Footer() {
  const locale = await getLocale();
  const t = await getDict();
  const P = getProfile(locale);
  const SERVICES = getServices(locale);
  return (
    <footer className="relative w-full border-t border-white/10">
      <div className="mx-auto max-w-screen-2xl px-5 py-16 md:px-10 lg:px-32">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="dm-sans text-xl font-bold tracking-wide text-white transition-opacity hover:opacity-90 lg:text-2xl"
            >
              {P.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
              {P.role} — {t.footer.tagline}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-4 inline-block text-sm text-gray-400 transition-colors hover:text-white"
            >
              {PROFILE.email}
            </a>

            <div className="mt-5">
              <SocialLinks centeredOnMobile={false} />
            </div>

            <Link
              href="/contact"
              className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all hover:-translate-y-0.5"
            >
              {t.footer.start}
              <span aria-hidden="true" className="rtl:-scale-x-100">→</span>
            </Link>
          </div>

          {/* Pages & Resources */}
          <div className="grid grid-cols-2 gap-8 sm:col-span-2 lg:col-span-3 lg:col-start-6">
            <nav aria-label={t.footer.pages}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                {t.footer.pages}
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.projects}
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.caseStudies}
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label={t.footer.resources}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                {t.footer.resources}
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link href="/skills" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.skills}
                  </Link>
                </li>
                <li>
                  <Link href="/experience" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.experience}
                  </Link>
                </li>
                <li>
                  <Link href="/projects#github-projects" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.footer.githubRepos}
                  </Link>
                </li>
                <li>
                  <Link href="/articles" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.articles}
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.footer.workProcess}
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {t.nav.faq}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Services & Available For */}
          <div className="space-y-8 sm:col-span-2 lg:col-span-4 lg:col-start-9">
            <nav aria-label={t.footer.services}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                {t.footer.services}
              </p>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.slice(0, 4).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
                {t.footer.availableFor}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-400">
                {t.footer.available.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-sm text-gray-500 sm:text-start">
            © {new Date().getFullYear()} {P.name}. {t.footer.rights}
          </p>
          <nav
            aria-label={t.footer.legal}
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-gray-500"
          >
            <Link href="/legal/privacy" className="transition-colors hover:text-gray-300">
              {t.footer.privacy}
            </Link>
            <span className="text-gray-600" aria-hidden="true">
              ·
            </span>
            <Link href="/legal/terms" className="transition-colors hover:text-gray-300">
              {t.footer.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
