import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import { ALL_PORTFOLIO_PROJECTS, CASE_STUDIES } from "@/data/projects";
import { FAQS, SERVICES, SKILL_GROUPS } from "@/data/portfolio-content";

/**
 * Portfolio chatbot.
 *
 * AI mode (recommended): set these server-side environment variables —
 *   LLM_API_KEY    API key for any OpenAI-compatible Chat Completions API
 *   LLM_BASE_URL   optional, defaults to https://api.openai.com/v1
 *                  (works with OpenAI, Groq, OpenRouter, Together, etc.)
 *   LLM_MODEL      optional, defaults to gpt-4o-mini
 *
 * Without a key the bot still works in "basic" mode, answering common
 * questions from the site's own data (English and Arabic).
 * The key never reaches the browser.
 */

type Msg = { role: "user" | "assistant"; content: string };

// ---------- knowledge built from the site's data ----------
const live = ALL_PORTFOLIO_PROJECTS.filter((p) => p.category !== "Open Source & GitHub");
const repos = ALL_PORTFOLIO_PROJECTS.filter((p) => p.category === "Open Source & GitHub");

const KNOWLEDGE = [
  `Name: ${PROFILE.name}. Title: ${PROFILE.role}. Location: ${PROFILE.location}. Email: ${PROFILE.email}.`,
  `Summary: ${PROFILE.heroSummary}`,
  `About: ${PROFILE.aboutLead} ${PROFILE.aboutPhilosophy}`,
  `Experience: ${PROFILE.experiences.map((e) => `${e.role} at ${e.company} (${e.location}, ${e.duration}) — ${e.summary}`).join(" | ")}`,
  `Education: ${PROFILE.education.map((e) => `${e.degree}, ${e.institution} (${e.duration})`).join(" | ")}`,
  `Skills: ${SKILL_GROUPS.map((g) => `${g.title}: ${g.items.map((i) => i.name).join(", ")}`).join(" | ")}`,
  `Services: ${SERVICES.map((s) => `${s.title} — ${s.summary}`).join(" | ")}`,
  `Live projects: ${live.map((p) => `${p.name} (${p.liveUrl}) — ${p.tagline}. Stack: ${p.technologies.join(", ")}`).join(" | ")}`,
  `GitHub repositories: ${repos.map((p) => `${p.name} (${p.githubUrl ?? p.liveUrl})`).join(", ")}. Profile: ${PROFILE.links.github}`,
  `Case studies: ${CASE_STUDIES.map((c) => `${c.title} (/case-studies/${c.slug})`).join(" | ")}`,
  `FAQ: ${FAQS.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" | ")}`,
  `Contact: contact form at /contact, email ${PROFILE.email}, Upwork ${PROFILE.links.upwork}, LinkedIn ${PROFILE.links.linkedin}.`,
].join("\n");

const SYSTEM_PROMPT = `You are the friendly assistant on ${PROFILE.name}'s portfolio website. You help visiting clients and recruiters learn about her work and get in touch.
Rules:
- Answer ONLY using the information below. If something isn't covered (prices, availability dates, private details), say you're not sure and suggest contacting Sana directly.
- Never invent projects, clients, numbers, or testimonials.
- Keep answers short: 2–5 sentences or a short list. Use plain text, no markdown headings.
- Reply in the same language the visitor uses (Arabic if they write in Arabic).
- When the visitor wants to hire or discuss a project, point them to the contact form at /contact or email ${PROFILE.email}.

INFORMATION:
${KNOWLEDGE}`;

// ---------- basic mode (no API key) ----------
const isArabic = (t: string) => /[؀-ۿ]/.test(t);

function basicReply(text: string): string {
  const q = text.toLowerCase();
  const ar = isArabic(text);
  // English words match at a word start ("ai" won't match "detail"); Arabic matches anywhere.
  const has = (...words: string[]) =>
    words.some((w) => (/^[a-z .]+$/.test(w) ? new RegExp(`\\b${w.replace(".", "\\.")}`).test(q) : q.includes(w)));

  if (has("hire", "contact", "email", "available", "work with", "quote", "price", "cost", "rate", "توظيف", "تواصل", "سعر", "تكلفة", "بريد")) {
    return ar
      ? `يسعد سناء مناقشة مشروعك. يمكنك إرسال التفاصيل عبر نموذج التواصل في صفحة /contact أو مراسلتها مباشرة على ${PROFILE.email}.`
      : `Sana would be happy to discuss your project. Share the details through the contact form at /contact, or email her directly at ${PROFILE.email}. She usually replies within one business day.`;
  }
  if (has("service", "offer", "do you do", "what can", "خدمات", "تقدم")) {
    return ar
      ? `تقدم سناء: ${SERVICES.map((s) => s.title).join("، ")}. التفاصيل في صفحة /services.`
      : `Sana offers: ${SERVICES.map((s) => s.title).join(", ")}. See /services for details on each.`;
  }
  if (has("project", "portfolio", "work", "built", "example", "مشاريع", "أعمال")) {
    const top = live.filter((p) => p.featured).slice(0, 5);
    return ar
      ? `من أبرز مشاريعها: ${top.map((p) => p.name).join("، ")}. شاهد جميع المشاريع في /projects.`
      : `Some highlights: ${top.map((p) => `${p.name} — ${p.tagline}`).join("; ")}. Browse all ${ALL_PORTFOLIO_PROJECTS.length} projects at /projects.`;
  }
  if (has("ai", "chatbot", "agent", "mcp", "llm", "ذكاء", "روبوت")) {
    return ar
      ? "تبني سناء تطبيقات ذكاء اصطناعي: تكامل نماذج اللغة الكبيرة، روبوتات محادثة مخصصة، وكلاء ذكاء اصطناعي، وأدوات MCP — مع إبقاء مفاتيح API على الخادم."
      : "Sana builds AI features into real products: LLM integrations, custom chatbots, AI agents with tool access via MCP (Model Context Protocol), and workflow automation — with API keys kept server-side.";
  }
  if (has("stack", "skill", "tech", "react", "next", "laravel", "node", "aws", "azure", "مهارات", "تقنيات")) {
    return ar
      ? "التقنيات الأساسية: React.js وNext.js وTypeScript وNode.js وPHP/Laravel و.NET وPython وMySQL/PostgreSQL، مع AWS وAzure وCI/CD وGA4 وSEO."
      : "Core stack: React.js, Next.js, TypeScript, Node.js, PHP/Laravel, .NET and Python, with MySQL/PostgreSQL — plus AWS, Azure, Vercel, CI/CD, DNS, technical SEO and GA4. Full list at /skills.";
  }
  if (has("experience", "year", "habibisoft", "fidsor", "خبرة", "سنوات")) {
    return ar
      ? `لدى سناء أكثر من 5 سنوات من الخبرة، وتعمل حاليًا ${PROFILE.experiences[0].role} في ${PROFILE.experiences[0].company} (دبي، الإمارات).`
      : `Sana has 5+ years of experience. She's currently ${PROFILE.experiences[0].role} at ${PROFILE.experiences[0].company} (Dubai, UAE), previously at FIDSOR and HIST. Details at /experience.`;
  }
  if (has("github", "repo", "source", "code")) {
    return `Sana's public repositories are at ${PROFILE.links.github} — ${repos.length} are also featured on the Projects page under "Open Source & GitHub".`;
  }
  if (has("hello", "hi", "hey", "salam", "مرحبا", "السلام")) {
    return ar
      ? "مرحبًا! أنا مساعد سناء. اسألني عن خدماتها أو مشاريعها أو كيفية التواصل معها."
      : "Hi! I'm Sana's portfolio assistant. Ask me about her services, projects, tech stack, or how to start a project with her.";
  }
  return ar
    ? `لست متأكدًا من ذلك. يمكنك سؤالي عن الخدمات أو المشاريع أو المهارات، أو التواصل مع سناء على ${PROFILE.email}.`
    : `I'm not sure about that one. Try asking about services, projects, skills or experience — or reach Sana directly at ${PROFILE.email}.`;
}

// ---------- tiny in-memory rate limit (per server instance) ----------
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 15;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ reply: "You're sending messages quickly — please wait a minute and try again." }, { status: 429 });
  }

  let messages: Msg[];
  try {
    const body = (await request.json()) as { messages?: unknown };
    messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m): m is Msg => !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last) return NextResponse.json({ reply: "Ask me anything about Sana's work." }, { status: 400 });

  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: basicReply(last.content), mode: "basic" });
  }

  try {
    const base = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 400,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
    });
    if (!res.ok) throw new Error(`LLM responded ${res.status}`);
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Empty LLM reply");
    return NextResponse.json({ reply, mode: "ai" });
  } catch (err) {
    console.error("Chat error:", err);
    // Fall back gracefully so visitors always get an answer.
    return NextResponse.json({ reply: basicReply(last.content), mode: "basic" });
  }
}
