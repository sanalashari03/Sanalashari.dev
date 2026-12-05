/**
 * Technologies shown in the "Technologies I Work With" carousel.
 * `match` lists the names used in projects.ts so "Used in N projects" is counted
 * from real project data. `icon` is a key resolved in TechCarousel.tsx.
 */

export type TechGroup = "frontend" | "backend" | "ai" | "cloud" | "data" | "tools";

export interface TechItem {
  id: string;
  name: string;
  group: TechGroup;
  color: string;
  icon: string;
  match: string[];
  /** Also count projects whose live URL contains this text (e.g. "vercel.app"). */
  matchUrl?: string;
  desc: { en: string; ar: string };
}

export const TECHNOLOGIES: TechItem[] = [
  // Frontend
  { id: "react", name: "React.js", group: "frontend", color: "#61DAFB", icon: "react", match: ["React.js", "React", "React 19"],
    desc: { en: "Component-driven UIs, dashboards and design systems.", ar: "واجهات مبنية على المكونات ولوحات تحكم وأنظمة تصميم." } },
  { id: "next", name: "Next.js", group: "frontend", color: "#FFFFFF", icon: "next", match: ["Next.js"],
    desc: { en: "SEO-ready sites and full stack apps with the App Router.", ar: "مواقع جاهزة لمحركات البحث وتطبيقات متكاملة بـ App Router." } },
  { id: "ts", name: "TypeScript", group: "frontend", color: "#3178C6", icon: "ts", match: ["TypeScript"],
    desc: { en: "Typed, maintainable code across frontend and backend.", ar: "شيفرة محكمة الأنواع وسهلة الصيانة في الواجهة والخادم." } },
  { id: "js", name: "JavaScript", group: "frontend", color: "#F7DF1E", icon: "js", match: ["JavaScript"],
    desc: { en: "Interactive interfaces and browser logic.", ar: "واجهات تفاعلية ومنطق يعمل في المتصفح." } },
  { id: "tailwind", name: "Tailwind CSS", group: "frontend", color: "#38BDF8", icon: "tailwind", match: ["Tailwind CSS"],
    desc: { en: "Responsive, consistent styling at speed.", ar: "تنسيق متجاوب ومتسق بسرعة عالية." } },
  // Backend
  { id: "node", name: "Node.js", group: "backend", color: "#5FA04E", icon: "node", match: ["Node.js", "Express", "Express 5"],
    desc: { en: "APIs and services with Express and TypeScript.", ar: "واجهات API وخدمات باستخدام Express وTypeScript." } },
  { id: "php", name: "PHP", group: "backend", color: "#8892BF", icon: "php", match: ["PHP", ".NET / PHP", "PHP / .NET", "CodeIgniter"],
    desc: { en: "Business backends, POS modules and CMS sites.", ar: "أنظمة أعمال خلفية ووحدات نقاط بيع ومواقع إدارة محتوى." } },
  { id: "laravel", name: "Laravel", group: "backend", color: "#FF2D20", icon: "laravel", match: ["Laravel"],
    desc: { en: "MVC apps with auth, Eloquent and migrations.", ar: "تطبيقات MVC مع المصادقة وEloquent والترحيلات." } },
  { id: "dotnet", name: ".NET", group: "backend", color: "#8A6CFF", icon: "dotnet", match: [".NET", ".NET / PHP", "PHP / .NET"],
    desc: { en: "Enterprise APIs integrated with web frontends.", ar: "واجهات API مؤسسية مدمجة مع واجهات الويب." } },
  { id: "python", name: "Python", group: "backend", color: "#FFD43B", icon: "python", match: ["Python"],
    desc: { en: "Backend services, automation and AI tooling.", ar: "خدمات خلفية وأتمتة وأدوات ذكاء اصطناعي." } },
  // AI
  { id: "llm", name: "LLM APIs", group: "ai", color: "#B2E1E5", icon: "sparkles", match: ["AI Insights"],
    desc: { en: "LLM features built safely into real products.", ar: "ميزات النماذج اللغوية مدمجة بأمان في منتجات حقيقية." } },
  { id: "agents", name: "AI Agents", group: "ai", color: "#6EC4CC", icon: "bot", match: [],
    desc: { en: "Agents and chatbots that act on business data.", ar: "وكلاء وروبوتات محادثة تعمل على بيانات الأعمال." } },
  { id: "mcp", name: "MCP", group: "ai", color: "#6EC4CC", icon: "network", match: [],
    desc: { en: "Connecting AI models to tools via Model Context Protocol.", ar: "ربط نماذج الذكاء الاصطناعي بالأدوات عبر بروتوكول MCP." } },
  // Cloud
  { id: "aws", name: "AWS", group: "cloud", color: "#FF9900", icon: "cloud", match: [],
    desc: { en: "Cloud hosting and production infrastructure.", ar: "استضافة سحابية وبنية تحتية للإنتاج." } },
  { id: "azure", name: "Azure", group: "cloud", color: "#3B9CFF", icon: "cloud", match: [],
    desc: { en: "Cloud deployments for enterprise workloads.", ar: "نشر سحابي لأعمال المؤسسات." } },
  { id: "vercel", name: "Vercel", group: "cloud", color: "#FFFFFF", icon: "vercel", match: ["Vercel"], matchUrl: "vercel.app",
    desc: { en: "Fast deploys with previews for every change.", ar: "نشر سريع مع معاينة لكل تغيير." } },
  { id: "cicd", name: "CI/CD", group: "cloud", color: "#4C9AFF", icon: "actions", match: [],
    desc: { en: "Automated lint, type-check, build and release.", ar: "فحص وبناء وإصدار مؤتمت لكل تحديث." } },
  // Data
  { id: "mysql", name: "MySQL", group: "data", color: "#4CA3D8", icon: "mysql", match: ["MySQL"],
    desc: { en: "Relational schemas for business and POS data.", ar: "مخططات علائقية لبيانات الأعمال ونقاط البيع." } },
  { id: "postgres", name: "PostgreSQL", group: "data", color: "#6B9BE8", icon: "postgres", match: ["PostgreSQL"],
    desc: { en: "Robust data layer with Drizzle ORM.", ar: "طبقة بيانات متينة مع Drizzle ORM." } },
  { id: "sanity", name: "Sanity CMS", group: "data", color: "#F36458", icon: "sanity", match: ["Sanity CMS"],
    desc: { en: "Editable content for marketing sites.", ar: "محتوى قابل للتعديل للمواقع التسويقية." } },
  // Tools
  { id: "ga4", name: "GA4", group: "tools", color: "#F9AB00", icon: "ga", match: ["GA4"],
    desc: { en: "Event tracking, key events and audiences.", ar: "تتبع الأحداث والتحويلات والجماهير." } },
  { id: "git", name: "Git & GitHub", group: "tools", color: "#F05032", icon: "git", match: [],
    desc: { en: "Branching, reviews and clean release history.", ar: "فروع ومراجعات شيفرة وسجل إصدارات منظم." } },
  { id: "figma", name: "Figma", group: "tools", color: "#F24E1E", icon: "figma", match: [],
    desc: { en: "Pixel-perfect handoff from design to code.", ar: "تحويل التصاميم إلى شيفرة بدقة تامة." } },
];

export const TECH_GROUPS: TechGroup[] = ["frontend", "backend", "ai", "cloud", "data", "tools"];
