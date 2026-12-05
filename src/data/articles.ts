/**
 * Articles shown at /articles.
 * Add a new object to ARTICLES to publish another article — the list page,
 * article page, sitemap and structured data update automatically.
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; code: string };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  /** ISO date, e.g. "2026-12-03" */
  date: string;
  body: ArticleBlock[];
}

export const ARTICLES: Article[] = [
  {
    slug: "ga4-event-tracking-nextjs",
    title: "Tracking Real Conversions with Google Analytics 4 in Next.js",
    excerpt:
      "Page views tell you who arrived. Events tell you who acted. A practical setup for GA4 in the Next.js App Router — custom events, key events and audiences.",
    category: "SEO & Analytics",
    tags: ["Next.js", "GA4", "Analytics", "SEO"],
    date: "2026-12-03",
    body: [
      {
        type: "p",
        text: "Most business websites install Google Analytics, look at page views for a week, and never open it again. The reason is simple: page views don't answer the question the business actually has — did this website bring us customers? GA4 can answer that, but only if you send it the right events.",
      },
      { type: "h2", text: "1. Load GA4 once, after the page is interactive" },
      {
        type: "p",
        text: "In the App Router, load gtag with next/script in the root layout and keep the measurement ID in an environment variable. With strategy=\"afterInteractive\" the script never blocks the first render, so analytics doesn't cost you Core Web Vitals.",
      },
      {
        type: "code",
        lang: "tsx",
        code: `// components/Analytics.tsx
import Script from "next/script";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={\`https://www.googletagmanager.com/gtag/js?id=\${GA_ID}\`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{\`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '\${GA_ID}');
      \`}</Script>
    </>
  );
}`,
      },
      { type: "h2", text: "2. Let Enhanced Measurement do the boring work" },
      {
        type: "p",
        text: "GA4's Enhanced Measurement already records scrolls, outbound clicks and file downloads. That covers clicks to a live demo, an Upwork profile or a PDF brochure without writing any code — check it is switched on in Admin → Data streams.",
      },
      { type: "h2", text: "3. Send one custom event for the action that matters" },
      {
        type: "p",
        text: "For most sites that action is a lead: a contact form, a quote request, a calculator result. Fire a single, well-named event when it succeeds — not when the button is clicked — and attach the parameters you'll want to segment by later.",
      },
      {
        type: "code",
        lang: "ts",
        code: `export function trackEvent(name: string, params?: Record<string, unknown>) {
  (window as any).gtag?.("event", name, params);
}

// after the form API returns 200
trackEvent("generate_lead", { form: "contact", project_type: "Web App" });`,
      },
      { type: "h2", text: "4. Mark it as a key event and build audiences" },
      {
        type: "ul",
        items: [
          "In Admin → Events, mark generate_lead as a key event so it appears in acquisition reports.",
          "Create an audience of visitors who reached the pricing or calculator page but didn't convert — useful for remarketing.",
          "Register custom parameters (like project_type) as custom dimensions so they show up in Explorations.",
        ],
      },
      { type: "h2", text: "5. Pair it with Search Console" },
      {
        type: "p",
        text: "GA4 shows what people do on the site; Google Search Console shows how they found it. Verify the domain, submit sitemap.xml, and link the two properties. Together they tell you which search queries actually produce leads — which is the number a business cares about.",
      },
    ],
  },
  {
    slug: "secure-llm-api-keys-nextjs",
    title: "Keeping LLM API Keys Off the Client: A Safe Pattern for AI Features in Next.js",
    excerpt:
      "Shipping a chatbot or AI feature? The fastest way to leak your API key is to call the model from the browser. Here is the server-side pattern I use instead.",
    category: "AI Engineering",
    tags: ["AI", "LLM", "Next.js", "Security"],
    date: "2026-11-20",
    body: [
      {
        type: "p",
        text: "Adding an AI feature to a web app is easy to prototype and easy to get wrong. If the model is called directly from React code, the API key travels to every visitor's browser — and anyone who opens DevTools can copy it and run up your bill.",
      },
      { type: "h2", text: "The rule: the browser never talks to the model" },
      {
        type: "p",
        text: "The browser talks to your own API route; your server talks to the model. In Next.js that is a Route Handler. The key lives in a server-only environment variable (no NEXT_PUBLIC_ prefix), so it is never bundled into client JavaScript.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// app/api/chat/route.ts — runs on the server only
export async function POST(req: Request) {
  const { message } = await req.json();
  if (typeof message !== "string" || message.length > 2000) {
    return Response.json({ error: "Invalid message" }, { status: 400 });
  }
  const res = await fetch(process.env.LLM_API_URL!, {
    method: "POST",
    headers: { Authorization: \`Bearer \${process.env.LLM_API_KEY}\`, "Content-Type": "application/json" },
    body: JSON.stringify({ input: message }),
  });
  return Response.json(await res.json());
}`,
      },
      { type: "h2", text: "Guardrails worth adding from day one" },
      {
        type: "ul",
        items: [
          "Validate and cap input length before it reaches the model.",
          "Rate-limit by IP or session so one visitor can't exhaust your quota.",
          "Keep the system prompt on the server, never in client code.",
          "Log requests and errors server-side so you can debug without exposing data.",
          "Return friendly errors to the UI and keep provider error details in logs.",
        ],
      },
      { type: "h2", text: "Where agents and MCP fit in" },
      {
        type: "p",
        text: "AI agents go a step further: the model can call tools — search your database, create a ticket, read a document. The Model Context Protocol (MCP) standardises how those tools are described and connected. The same rule applies, only more strictly: tools run on the server, with their own permissions, and the model only ever sees the results it is allowed to see.",
      },
      {
        type: "p",
        text: "Built this way, an AI feature is just another well-behaved backend endpoint — testable, observable and safe to put in front of real users.",
      },
    ],
  },
  {
    slug: "nextjs-production-checklist-cicd-dns-seo",
    title: "Shipping Next.js to Production: A CI/CD, DNS and SEO Checklist",
    excerpt:
      "The code is done — now it has to live on a real domain, deploy safely and be found on Google. The checklist I run before every production launch.",
    category: "Cloud & DevOps",
    tags: ["Next.js", "CI/CD", "DNS", "SEO", "AWS", "Azure"],
    date: "2026-11-05",
    body: [
      {
        type: "p",
        text: "A surprising number of launches go wrong after the code is finished: a domain that points nowhere, a deploy that breaks production on a Friday, or a site Google can't index. This is the checklist I go through for every Next.js release, whether it lands on Vercel, AWS or Azure.",
      },
      { type: "h2", text: "1. CI/CD: every change goes through the pipeline" },
      {
        type: "ul",
        items: [
          "Every pull request runs install, lint, type-check and build — if the build fails, it never merges.",
          "Preview deployments for each branch so clients review the real thing, not screenshots.",
          "Production deploys only from the main branch, never from a laptop.",
          "Secrets (API keys, database URLs) live in the platform's environment settings, not in the repository.",
        ],
      },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/workflows/ci.yml
name: CI
on: [pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm run build`,
      },
      { type: "h2", text: "2. DNS and domains" },
      {
        type: "ul",
        items: [
          "Apex domain (example.com) uses an A record or ALIAS to the host; www uses a CNAME.",
          "Pick one canonical version (with or without www) and redirect the other to it.",
          "Lower the TTL a day before switching hosts so the change propagates quickly.",
          "Confirm SSL is issued and HTTP redirects to HTTPS.",
          "Don't forget existing MX records — moving a website must never break company email.",
        ],
      },
      { type: "h2", text: "3. SEO before launch, not after" },
      {
        type: "ul",
        items: [
          "Unique title and meta description on every page, using the Metadata API.",
          "Canonical URLs, sitemap.xml and robots.txt generated by the app.",
          "Open Graph images so shared links look professional.",
          "Structured data (Organization, Person, FAQ, Article) where it applies.",
          "Verify the domain in Google Search Console and submit the sitemap on launch day.",
        ],
      },
      { type: "h2", text: "4. Measure from the first visitor" },
      {
        type: "p",
        text: "Install GA4 before launch, with the key conversion event already defined. The first week of traffic is often the most informative — it would be a shame to miss it.",
      },
      {
        type: "p",
        text: "None of these steps is difficult on its own. Doing all of them, every time, is what makes a launch boring — and a boring launch is exactly what a client wants.",
      },
    ],
  },
];

export function readingTime(article: Article) {
  const words = article.body
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.type === "code" ? b.code : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(iso: string, locale: "en" | "ar" = "en") {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
