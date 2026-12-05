import { getDict, getLocale } from "@/i18n/server";
import { getProfile } from "@/i18n/content";
import { HeroAvatar } from "./HeroAvatar";
import { SocialLinks } from "./SocialLinks";
import { ButtonLink, Container } from "./ui";
import { Reveal } from "./Reveal";
import { CountUp, RotatingWords } from "./motion";
import { Check } from "lucide-react";
import { BrandLogo, type Brand } from "./BrandLogo";

/** Brands whose platforms appear in the portfolio. Logos load from each client's own live site. */
const BRANDS: Brand[] = [
  { name: "INGENEV", kind: "mark", logo: "https://www.ingenevpower.com/logo/ingenev-shield-white.png", href: "https://www.ingenevpower.com/" },
  { name: "HabibiSoft", kind: "wordmark", logo: "https://habibisoft.com/assets/Habib%20Soft%20logo-1414352b.png", href: "https://habibisoft.com/" },
  { name: "FIDSOR", kind: "mark" },
  { name: "Qiyavo", kind: "mark", tile: true, logo: "https://qiyavo.com/new_logo.png", href: "https://qiyavo.com/" },
  { name: "KAPL", kind: "mark", logo: "https://media.kapl.org.sa/uploads/Pictures/website_logo.png", href: "https://kapl.org.sa/en" },
  { name: "YEYO Rental", kind: "wordmark", logo: "https://rental.yeyocar.com/assets/frontend/yeyo/yeyo-logo.png", href: "https://rental.yeyocar.com/" },
  { name: "QHMC Pro", kind: "mark", logo: "https://qhmcpro.com/content/images/logo-schon.png" },
  { name: "MPROG", kind: "mark", tile: true, logo: "https://mprog-website.vercel.app/assets/images/mprog-logo.png", href: "https://mprog-website.vercel.app/" },
  { name: "SANA Online", kind: "mark", logo: "https://sanaonline.org/wp-content/uploads/2023/01/sana.png", href: "https://sanaonline.org/" },
  { name: "NAPCO", kind: "wordmark", logo: "https://horizons-cdn.hostinger.com/b8565fad-c1eb-4c8c-b5dc-56d0b57cca35/7de99f05df3aff193c261d5c482d4b0c.webp" },
];

export async function Hero() {
  const locale = await getLocale();
  const t = await getDict();
  const PROFILE = getProfile(locale);
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pattern-lattice pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="glow-a pointer-events-none absolute -top-40 end-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(18,70,84,0.6),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="glow-b pointer-events-none absolute -bottom-32 start-[-12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.04),transparent_65%)]"
      />
      <Container as="div" className="pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="grid items-center gap-10 sm:grid-cols-[1.35fr_1fr] md:gap-16">
          <Reveal className="flex flex-col items-center text-center md:items-start md:text-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-gray-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              {PROFILE.availability}
            </span>

            <p className="mt-4 text-sm text-gray-400 md:text-base">
              {PROFILE.name} · <RotatingWords words={t.hero.roles} />
            </p>

            <h1
              id="hero-heading"
              className="dm-sans mt-3 text-3xl font-bold tracking-tight text-white !leading-snug md:text-4xl lg:text-[2.75rem]"
            >
              <span className="text-outline">{PROFILE.headlinePrefix} </span>
              {PROFILE.headlineMain}
            </h1>

            <p className="mt-5 max-w-xl leading-relaxed text-gray-300">{PROFILE.heroSummary}</p>

            <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
              <ButtonLink href="/projects">{t.hero.explore}</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                {t.hero.discuss}
              </ButtonLink>
            </div>

            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-300 md:justify-start" aria-label={t.hero.highlights}>
              {t.hero.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 w-full">
              <SocialLinks />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <HeroAvatar />
          </Reveal>
        </div>
      </Container>

      {/* Proof strip */}
      <Container as="div" className="pb-6">
        <Reveal delay={0.2}>
          <div id="proof" className="space-y-5">
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" aria-label={t.hero.highlights}>
              {PROFILE.proofStats.map((stat) => (
                <li key={stat.label} className="glass-card px-5 py-5 text-center md:text-start">
                  <p className="dm-sans text-3xl font-bold text-white md:text-[2rem]">
                    <bdi dir={/^\d/.test(stat.value) ? "ltr" : undefined}>
                      <CountUp value={stat.value} />
                    </bdi>
                  </p>
                  <p className="mt-1 text-sm text-gray-400">{stat.label.replace(/^& /, "").replace(/^و/, "")}</p>
                  <span aria-hidden="true" className="mx-auto mt-4 block h-px w-10 bg-white/20 md:mx-0" />
                </li>
              ))}
            </ul>

            <div className="relative left-1/2 w-screen -translate-x-1/2 pt-6">
              <div className="marquee w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]" dir="ltr" aria-label={t.hero.brandsLabel}>
                <div className="marquee-track flex w-max">
                  {[0, 1].map((copy) => (
                    <ul key={copy} className="flex shrink-0 items-center gap-14 pe-14" aria-hidden={copy === 1 ? true : undefined}>
                      {BRANDS.map((b) => (
                        <li key={`${copy}-${b.name}`} className="shrink-0">
                          <BrandLogo brand={b} />
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
