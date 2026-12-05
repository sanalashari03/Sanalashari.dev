import { getDict, getLocale } from "@/i18n/server";
import { getProjects } from "@/i18n/content";
import { TECHNOLOGIES } from "@/data/tech";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Container } from "./ui";
import { TechCarousel, type CarouselTech } from "./TechCarousel";

/**
 * "Technologies I Work With" — an interactive carousel with category tabs,
 * arrows, swipe, autoplay and a progress bar. Project counts are computed
 * from the real project data.
 */
export async function TechStackSection() {
  const locale = await getLocale();
  const t = await getDict();
  const projects = getProjects(locale);

  const items: CarouselTech[] = TECHNOLOGIES.map((tech) => {
    const used = projects.filter(
      (p) => p.technologies.some((name) => tech.match.includes(name)) || (tech.matchUrl ? p.liveUrl.includes(tech.matchUrl) : false)
    );
    // Prefer featured / live client work as examples.
    const examples = [...used].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 2).map((p) => p.name);
    return {
      id: tech.id,
      name: tech.name,
      group: tech.group,
      color: tech.color,
      icon: tech.icon,
      desc: tech.desc[locale],
      count: used.length,
      examples,
    };
  });

  return (
    <Container id="tech-stack" labelledBy="tech-heading" className="py-14 md:py-16">
      <Reveal>
        <SectionHeading
          id="tech-heading"
          eyebrow={t.techStack.eyebrow}
          outlineText={t.techStack.outline}
          solidText={t.techStack.solid}
          description={t.techStack.desc}
        />
      </Reveal>
      <TechCarousel
        items={items}
        rtl={locale === "ar"}
        labels={{
          all: t.techStack.all,
          prev: t.techStack.prev,
          next: t.techStack.next,
          usedIn: t.techStack.usedIn,
          carousel: t.techStack.carousel,
          groups: t.techStack.groups,
        }}
      />
    </Container>
  );
}
