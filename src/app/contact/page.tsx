import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { DICT } from "@/i18n/dict";
import { getProfile } from "@/i18n/content";
import { Clock, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { FaqSection } from "@/components/sections";
import { Container } from "@/components/ui";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Sana Lashari — full stack web applications, APIs, dashboards and AI integrations. Reach out by form, email, Upwork or LinkedIn.",
  alternates: { canonical: "/contact" },
};


export default async function ContactPage() {
  const locale = await getLocale();
  const t = DICT[locale];
  const P = getProfile(locale);
  const channels = [
    { label: t.pages.contact.emailLabel, value: PROFILE.email, href: PROFILE.gmailCompose, icon: Mail },
    { label: "WhatsApp", value: PROFILE.whatsapp, href: PROFILE.whatsappUrl, icon: FaWhatsapp },
    { label: "Upwork", value: t.pages.contact.upworkValue, href: PROFILE.links.upwork, icon: SiUpwork },
    { label: "GitHub", value: "github.com/sanalashari03", href: PROFILE.links.github, icon: FaGithub },
    { label: "LinkedIn", value: PROFILE.name, href: PROFILE.links.linkedin, icon: FaLinkedinIn },
  ];
  return (
    <>
      <PageHero
        eyebrow={t.pages.contact.eyebrow}
        outlineText={t.pages.contact.outline}
        solidText={t.pages.contact.solid}
        description={t.pages.contact.desc}
      />

      <Container className="py-10" labelledBy="contact-form-heading">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="contact-form-heading" className="dm-sans mb-5 text-xl font-bold text-white">
              {t.pages.contact.formHeading}
            </h2>
            <ContactForm />
          </div>

          <aside aria-label={t.pages.contact.otherWays} className="space-y-4">
            <h2 className="dm-sans mb-5 text-xl font-bold text-white">{t.pages.contact.otherWays}</h2>
            {channels.map((c) => {
              const Icon = c.icon;
              const external = !c.href.startsWith("mailto:");
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer me" : undefined}
                  className="glass-card flex items-center gap-4 p-4"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05]">
                    <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-gray-400">{c.label}</span>
                    <span className="block break-all text-sm font-semibold text-white">{c.value}</span>
                  </span>
                </a>
              );
            })}
            <div className="glass-card space-y-3 p-5 text-sm text-gray-300">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gray-400" aria-hidden="true" /> {P.location}
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-gray-400" aria-hidden="true" /> {t.pages.contact.timezone}
              </p>
            </div>
          </aside>
        </div>
      </Container>

      <FaqSection />
    </>
  );
}
