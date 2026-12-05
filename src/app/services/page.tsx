import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { PageHero } from "@/components/PageHero";
import { CapabilitiesSection, FaqSection, ProcessSection, ServicesSection } from "@/components/sections";
import { CtaBanner } from "@/components/CtaBanner";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full stack web development, React.js & Next.js, custom web apps, enterprise software, backend & APIs, AI-powered applications, AI chatbots, dashboards and website maintenance.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  return (
    <>
      <PageHero
        eyebrow={t.pages.services.eyebrow}
        outlineText={t.pages.services.outline}
        solidText={t.pages.services.solid}
        description={t.pages.services.desc}
      >
        <ButtonLink href="/contact">{t.pages.services.start}</ButtonLink>
      </PageHero>
      <ServicesSection />
      <CapabilitiesSection />
      <ProcessSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
