import type { Metadata, Viewport } from "next";
import { DM_Sans, Open_Sans, Almarai } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";
import { Analytics } from "@/components/Analytics";
import { Chatbot } from "@/components/Chatbot";
import { ScrollProgress, Spotlight } from "@/components/motion";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getLocale } from "@/i18n/server";
import { dirOf } from "@/i18n/config";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap" });
/** Arabic typeface (same family Qiyavo uses for its Arabic site). */
const arabicFont = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

const title = `${PROFILE.name} | ${PROFILE.role}`;
const description =
  "Sana Lashari is a Full Stack Engineer and AI Engineer with 5+ years of experience building scalable web applications, enterprise platforms, AI agents and chatbots — with AWS, Azure, CI/CD, SEO and GA4 delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: { default: title, template: `%s | ${PROFILE.name}` },
  description,
  applicationName: `${PROFILE.name} Portfolio`,
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  creator: PROFILE.name,
  keywords: [
    "Sana Lashari",
    "Full Stack Engineer",
    "AI Engineer",
    "React.js Developer",
    "Next.js Developer",
    "Laravel Developer",
    "AI Chatbot Developer",
    "Freelance Web Developer Pakistan",
    "Enterprise Web Applications",
    "AI Agents",
    "MCP Model Context Protocol",
    "AWS",
    "Microsoft Azure",
    "CI/CD Pipelines",
    "Technical SEO",
    "Google Analytics 4",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: PROFILE.siteUrl,
    siteName: PROFILE.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.siteUrl,
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "HabibiSoft", url: "https://habibisoft.com/" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Sindh" },
  sameAs: [PROFILE.links.github, PROFILE.links.linkedin, PROFILE.links.upwork],
  knowsAbout: ["React.js", "Next.js", "TypeScript", "Node.js", "Laravel", ".NET", "Python", "MySQL", "PostgreSQL", "LLM integration", "AI agents", "Model Context Protocol", "AWS", "Microsoft Azure", "CI/CD", "DNS", "Technical SEO", "Google Analytics 4"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${PROFILE.name} — Portfolio`,
  url: PROFILE.siteUrl,
  author: { "@type": "Person", name: PROFILE.name },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${dmSans.variable} ${openSans.variable} ${arabicFont.variable}`}>
      <body className="site-canvas antialiased">
        <LocaleProvider locale={locale}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
        </a>
        <ScrollProgress />
        <Spotlight />
        <Navbar />
        <main id="main" className="relative min-h-screen overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <Chatbot />
        </LocaleProvider>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]) }} />
      </body>
    </html>
  );
}
