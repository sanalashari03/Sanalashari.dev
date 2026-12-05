import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { PROFILE } from "@/data/profile";
import { getLocale } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for sanalashari.dev.",
  alternates: { canonical: "/legal/terms" },
};

const COPY = {
  en: {
    eyebrow: "Legal",
    outline: "Terms of",
    solid: "Use",
    paras: [
      "The content of this website is provided for information about my professional work. Project names, logos and screenshots belong to their respective owners and are shown to illustrate work I contributed to.",
      "Information here is not a binding offer. Scope, timelines and pricing for any engagement are agreed in writing (for example through an Upwork contract or a signed proposal).",
      "Links to third-party websites are provided for convenience; I'm not responsible for their content.",
    ],
    q: "Questions:",
  },
  ar: {
    eyebrow: "قانوني",
    outline: "شروط",
    solid: "الاستخدام",
    paras: [
      "يُقدَّم محتوى هذا الموقع للتعريف بعملي المهني. أسماء المشاريع وشعاراتها ولقطات الشاشة مملوكة لأصحابها، وتُعرض لتوضيح الأعمال التي شاركت فيها.",
      "المعلومات الواردة هنا ليست عرضًا ملزمًا. يُتفق على نطاق أي تعاون وجدوله الزمني وتكلفته كتابيًا (مثل عقد عبر Upwork أو عرض موقّع).",
      "روابط المواقع الخارجية مقدّمة للتسهيل فقط، ولست مسؤولة عن محتواها.",
    ],
    q: "للاستفسارات:",
  },
};

export default async function TermsPage() {
  const c = COPY[await getLocale()];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} outlineText={c.outline} solidText={c.solid} />
      <Container as="div" className="py-10">
        <div className="mx-auto max-w-3xl space-y-5 leading-relaxed text-gray-300">
          {c.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {c.q}{" "}
            <a className="text-white underline" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </p>
        </div>
      </Container>
    </>
  );
}
