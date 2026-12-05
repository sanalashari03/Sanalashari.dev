import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { PROFILE } from "@/data/profile";
import { getLocale } from "@/i18n/server";

export const metadata: Metadata = {
  title: "Site Privacy",
  description: "How sanalashari.dev handles information submitted through the contact form.",
  alternates: { canonical: "/legal/privacy" },
};

const COPY = {
  en: {
    eyebrow: "Legal",
    outline: "Site",
    solid: "Privacy",
    intro: "This website is a personal portfolio. It does not use advertising trackers and does not sell or share personal information.",
    formH: "Contact form",
    form: "When you send a message through the contact form, your name, email address, project details and budget range are emailed to me so I can reply. They are used only to respond to your inquiry and are not added to any mailing list.",
    chatH: "Chat assistant",
    chat: "Messages you type into the chat assistant are sent to the website's server to generate a reply. If an AI model is enabled, the message is passed to that provider only to produce the answer.",
    hostH: "Hosting & analytics",
    host: "The hosting provider may keep standard server logs (such as IP address and browser type) for security and reliability. Google Analytics 4 is used in aggregate to understand which pages are useful. A small cookie remembers your language choice.",
    qH: "Questions",
    q: "To ask about or delete anything you've sent, email",
  },
  ar: {
    eyebrow: "قانوني",
    outline: "سياسة",
    solid: "الخصوصية",
    intro: "هذا الموقع معرض أعمال شخصي. لا يستخدم أدوات تتبع إعلانية، ولا يبيع المعلومات الشخصية أو يشاركها.",
    formH: "نموذج التواصل",
    form: "عند إرسال رسالة عبر نموذج التواصل، يُرسل اسمك وبريدك الإلكتروني وتفاصيل مشروعك ونطاق الميزانية إلى بريدي حتى أتمكن من الرد. تُستخدم هذه المعلومات للرد على استفسارك فقط، ولا تُضاف إلى أي قائمة بريدية.",
    chatH: "مساعد المحادثة",
    chat: "تُرسل الرسائل التي تكتبها في مساعد المحادثة إلى خادم الموقع لإعداد الرد. وعند تفعيل نموذج ذكاء اصطناعي، تُمرَّر الرسالة إلى مزوّده فقط لإنتاج الإجابة.",
    hostH: "الاستضافة والتحليلات",
    host: "قد يحتفظ مزود الاستضافة بسجلات خادم قياسية (مثل عنوان IP ونوع المتصفح) لأغراض الأمان والموثوقية. ويُستخدم Google Analytics 4 بصورة إجمالية لمعرفة الصفحات المفيدة. وتحفظ ملفات تعريف ارتباط صغيرة اختيارك للغة.",
    qH: "أسئلة",
    q: "للاستفسار عن أي شيء أرسلته أو لحذفه، راسلني على",
  },
};

export default async function PrivacyPage() {
  const c = COPY[await getLocale()];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} outlineText={c.outline} solidText={c.solid} />
      <Container as="div" className="py-10">
        <div className="mx-auto max-w-3xl space-y-5 leading-relaxed text-gray-300">
          <p>{c.intro}</p>
          <h2 className="dm-sans pt-4 text-xl font-bold text-white">{c.formH}</h2>
          <p>{c.form}</p>
          <h2 className="dm-sans pt-4 text-xl font-bold text-white">{c.chatH}</h2>
          <p>{c.chat}</p>
          <h2 className="dm-sans pt-4 text-xl font-bold text-white">{c.hostH}</h2>
          <p>{c.host}</p>
          <h2 className="dm-sans pt-4 text-xl font-bold text-white">{c.qH}</h2>
          <p>
            {c.q}{" "}
            <a className="text-white underline" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
