import { Hero } from "@/components/Hero";
import {
  AboutSection,
  CapabilitiesSection,
  CaseStudiesSection,
  ExperienceSection,
  FaqSection,
  FeaturedProjectsSection,
  ProcessSection,
  ServicesSection,
  SkillsSection,
  TestimonialsSection,
  WhySection,
} from "@/components/sections";
import { CtaBanner } from "@/components/CtaBanner";
import { TechStackSection } from "@/components/TechMarquee";
import { FAQS } from "@/data/portfolio-content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <CaseStudiesSection />
      <AboutSection />
      <FeaturedProjectsSection />
      <TechStackSection />
      <WhySection />
      <CapabilitiesSection />
      <SkillsSection />
      <ExperienceSection />
      <ServicesSection limit={6} />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
