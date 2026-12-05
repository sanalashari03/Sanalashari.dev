export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: "fullstack" | "ai" | "api" | "architecture";
}

export interface SkillItem {
  name: string;
  category: string;
  iconKey: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface ServiceItem {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  stack: string[];
  whoThisIsFor: string[];
  problemsSolved: string[];
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EngagementHighlight {
  id: string;
  context: string;
  title: string;
  description: string;
  location: string;
  period: string;
  verifyUrl: string;
  verifyLabel: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "fullstack-web",
    title: "Full Stack Web Platforms",
    description:
      "End-to-end web applications built with React.js, Next.js, TypeScript, PHP/Laravel, Node.js, and .NET — engineered from Figma to production.",
    icon: "fullstack",
  },
  {
    id: "ai-engineering",
    title: "AI Engineering & Automation",
    description:
      "LLM integrations, AI agents connected to tools and data through MCP, custom AI chatbots, and workflow automation built into real business software.",
    icon: "ai",
  },
  {
    id: "apis-databases",
    title: "APIs, Auth & Databases",
    description:
      "Secure REST & GraphQL API integrations, role-based authentication gateways, relational MySQL/PostgreSQL architectures, and CRUD systems.",
    icon: "api",
  },
  {
    id: "cloud-devops-growth",
    title: "Cloud, CI/CD & Growth",
    description:
      "AWS, Azure and Vercel hosting, CI/CD pipelines, DNS and domain setup, technical SEO, and Google Analytics 4 event tracking and audiences.",
    icon: "architecture",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "FRONTEND",
    items: [
      { name: "React.js", category: "Frontend", iconKey: "react" },
      { name: "Next.js", category: "Frontend", iconKey: "nextjs" },
      { name: "TypeScript", category: "Frontend", iconKey: "typescript" },
      { name: "JavaScript (ES6+)", category: "Frontend", iconKey: "javascript" },
      { name: "HTML5 & CSS3", category: "Frontend", iconKey: "html" },
      { name: "Tailwind CSS", category: "Frontend", iconKey: "tailwind" },
      { name: "Material UI", category: "Frontend", iconKey: "mui" },
      { name: "Vite", category: "Frontend", iconKey: "vite" },
      { name: "Vue.js", category: "Frontend", iconKey: "vue" },
    ],
  },
  {
    id: "backend",
    title: "BACKEND",
    items: [
      { name: "Node.js", category: "Backend", iconKey: "nodejs" },
      { name: "Python", category: "Backend", iconKey: "python" },
      { name: "PHP", category: "Backend", iconKey: "php" },
      { name: "Laravel", category: "Backend", iconKey: "laravel" },
      { name: ".NET", category: "Backend", iconKey: "dotnet" },
      { name: "REST APIs", category: "Backend", iconKey: "api" },
      { name: "Authentication & RBAC", category: "Backend", iconKey: "api" },
    ],
  },
  {
    id: "ai-engineering",
    title: "AI ENGINEERING",
    items: [
      { name: "LLM Integration", category: "AI Engineering", iconKey: "llm" },
      { name: "AI Chatbots", category: "AI Engineering", iconKey: "bot" },
      { name: "AI Agents", category: "AI Engineering", iconKey: "ai" },
      { name: "MCP (Model Context Protocol)", category: "AI Engineering", iconKey: "ai" },
      { name: "AI Automation", category: "AI Engineering", iconKey: "automation" },
      { name: "Prompt Engineering", category: "AI Engineering", iconKey: "llm" },
      { name: "AI-Powered Applications", category: "AI Engineering", iconKey: "ai" },
    ],
  },
  {
    id: "database",
    title: "DATABASE",
    items: [
      { name: "MySQL", category: "Database", iconKey: "mysql" },
      { name: "PostgreSQL", category: "Database", iconKey: "postgres" },
      { name: "SQLite · Drizzle ORM", category: "Database", iconKey: "database" },
      { name: "Sanity CMS", category: "Database", iconKey: "database" },
    ],
  },
  {
    id: "cloud",
    title: "CLOUD & DEVOPS",
    items: [
      { name: "AWS", category: "Cloud", iconKey: "aws" },
      { name: "Microsoft Azure", category: "Cloud", iconKey: "azure" },
      { name: "Vercel", category: "Cloud", iconKey: "vercel" },
      { name: "CI/CD Pipelines", category: "DevOps", iconKey: "git" },
      { name: "DNS & Domain Configuration", category: "DevOps", iconKey: "webhook" },
      { name: "Production Deployment", category: "DevOps", iconKey: "vercel" },
      { name: "Git & GitHub", category: "Version Control", iconKey: "git" },
    ],
  },
  {
    id: "tools",
    title: "SEO, ANALYTICS & INTEGRATIONS",
    items: [
      { name: "Technical SEO", category: "Optimization", iconKey: "seo" },
      { name: "Google Analytics 4", category: "Analytics", iconKey: "ga4" },
      { name: "GA4 Events & Audiences", category: "Analytics", iconKey: "ga4" },
      { name: "Google Search Console", category: "Analytics", iconKey: "seo" },
      { name: "Third-Party API Integration", category: "Systems", iconKey: "webhook" },
      { name: "WordPress", category: "CMS & Web", iconKey: "wordpress" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "full-stack-web-development",
    eyebrow: "01 · Full Stack",
    title: "Full Stack Web Development",
    summary: "Modern, scalable web applications with complete frontend and backend functionality — designed, built, deployed and maintained by one engineer.",
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "PHP", "Laravel", "MySQL", "PostgreSQL"],
    whoThisIsFor: [
      "Startups that need a product built end to end",
      "Businesses replacing spreadsheets or legacy tools with a web app",
      "Teams that need an extra senior pair of hands across the whole stack",
    ],
    problemsSolved: [
      "Disconnected frontend and backend work that slows releases",
      "Prototypes that can't handle real users or real data",
      "Codebases that are hard to extend or hand over",
    ],
    deliverables: [
      "Responsive React.js / Next.js application",
      "Backend services, REST APIs and database schema",
      "Authentication, roles and admin tooling",
      "Production deployment with a documented repository",
    ],
  },
  {
    slug: "ai-applications-agents",
    eyebrow: "02 · AI Engineering",
    title: "AI Applications & AI Agents",
    summary: "Intelligent AI-powered applications, LLM integrations, AI agents and MCP-based tool connections that automate real business work.",
    stack: ["LLM APIs", "AI Agents", "MCP", "Node.js", "Python", "Next.js"],
    whoThisIsFor: [
      "Businesses with repetitive, document- or data-heavy workflows",
      "Products that want AI features built in, not bolted on",
      "Teams exploring AI agents connected to their own tools and data",
    ],
    problemsSolved: [
      "Manual work that an LLM can draft, classify or summarise",
      "AI prototypes that never make it to production",
      "Exposed API keys and unsafe AI integrations",
    ],
    deliverables: [
      "LLM features integrated into your web app",
      "AI agents with tool access via MCP or custom APIs",
      "Server-side key handling, logging and guardrails",
      "Prompt design and evaluation of outputs",
    ],
  },
  {
    slug: "ai-chatbots",
    eyebrow: "03 · Conversational AI",
    title: "AI Chatbots",
    summary: "Custom AI chatbots and conversational interfaces for customer support, lead capture and internal business workflows.",
    stack: ["LLM APIs", "Next.js", "Node.js", "REST APIs"],
    whoThisIsFor: [
      "Websites that want to answer visitor questions 24/7",
      "Support teams handling the same questions repeatedly",
      "Internal teams that need quick answers from company knowledge",
    ],
    problemsSolved: [
      "Slow response times on enquiries",
      "Generic chat widgets that don't know your business",
      "Leads lost outside working hours",
    ],
    deliverables: [
      "Branded chat interface for web",
      "Answers grounded in your own content",
      "Hand-off to email or human support",
      "Conversation analytics via GA4 events",
    ],
  },
  {
    slug: "enterprise-applications",
    eyebrow: "04 · Enterprise",
    title: "Enterprise Applications",
    summary: "Business platforms, dashboards, management systems and enterprise solutions with role-based access and clean data flows.",
    stack: ["React.js", "Next.js", "TypeScript", ".NET", "PHP", "MySQL"],
    whoThisIsFor: [
      "Companies running operations across several tools",
      "Retail, POS, ERP and service businesses",
      "Organisations that need secure internal portals",
    ],
    problemsSolved: [
      "Data scattered across systems with no single view",
      "Slow, hard-to-use internal tools",
      "Missing permissions and audit-friendly workflows",
    ],
    deliverables: [
      "Admin panels and role-based dashboards",
      "Data tables, forms and reporting views",
      "Integration with existing APIs and databases",
      "Maintainable component library",
    ],
  },
  {
    slug: "api-development-integration",
    eyebrow: "05 · Backend",
    title: "API Development & Integration",
    summary: "REST APIs, backend integrations, authentication systems and third-party services that connect your product reliably.",
    stack: ["Node.js", "Express", "PHP", "Laravel", ".NET", "Python", "REST APIs"],
    whoThisIsFor: [
      "Products that need a backend or a public API",
      "Apps connecting payments, CRMs, maps or messaging",
      "Teams consolidating several services behind one auth layer",
    ],
    problemsSolved: [
      "Fragile integrations that break silently",
      "Inconsistent authentication across apps",
      "Undocumented endpoints nobody wants to touch",
    ],
    deliverables: [
      "Documented REST API endpoints",
      "Token-based authentication and role-based access",
      "Third-party service integrations",
      "Error handling, validation and logging",
    ],
  },
  {
    slug: "website-development-optimization",
    eyebrow: "06 · Web & Growth",
    title: "Website Development & Optimization",
    summary: "Professional websites, responsive interfaces, technical SEO, GA4 analytics, cloud hosting, DNS and CI/CD — built to load fast and be measured.",
    stack: ["Next.js", "Tailwind CSS", "Technical SEO", "GA4", "AWS", "Azure", "Vercel", "CI/CD"],
    whoThisIsFor: [
      "Businesses launching or rebuilding their website",
      "Sites that rank poorly or load slowly",
      "Teams with no visibility into what visitors do",
    ],
    problemsSolved: [
      "Missing metadata, sitemaps and structured data",
      "No analytics or conversion tracking",
      "Manual, risky deployments and DNS mistakes",
    ],
    deliverables: [
      "Responsive, accessible website",
      "SEO metadata, sitemap, structured data and Search Console setup",
      "GA4 with event tracking and audiences",
      "Hosting, DNS/SSL and CI/CD deployment pipeline",
    ],
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  { step: "01", title: "Discovery & Requirements", description: "Understanding business objectives, users and technical requirements before any code is written." },
  { step: "02", title: "Architecture & Planning", description: "Planning the application structure, technologies, data model, APIs and system architecture." },
  { step: "03", title: "Development & Integration", description: "Building the frontend, backend, APIs, AI features and third-party integrations in focused iterations." },
  { step: "04", title: "Testing & Optimization", description: "Testing functionality, performance, responsiveness, SEO and reliability across devices and browsers." },
  { step: "05", title: "Deployment & Delivery", description: "Deploying through CI/CD to AWS, Azure or Vercel, with DNS, SSL and GA4 analytics configured." },
  { step: "06", title: "Maintenance & Improvement", description: "Continuous improvements, monitoring, optimization and ongoing technical support after launch." },
];

export const VERIFIED_ENGAGEMENTS: EngagementHighlight[] = [
  {
    id: "habibisoft-uae",
    context: "DUBAI, UAE · FULL STACK ENGINEER",
    title: "Enterprise Web & POS Ecosystem (HabibiSoft)",
    description:
      "Collaborating remotely with the HabibiSoft engineering team in Dubai to ship production React.js, Next.js, TypeScript, and PHP applications, REST APIs, and authentication portals.",
    location: "Remote · Dubai, UAE",
    period: "Oct 2025 – Present",
    verifyUrl: "https://habibisoft.com/",
    verifyLabel: "View HabibiSoft",
  },
  {
    id: "international-deployments",
    context: "INTERNATIONAL CLIENT DELIVERY",
    title: "9+ Production Websites & SaaS Portals Live",
    description:
      "Delivered real-world web platforms across clean energy (INGENEV), workforce SaaS (Qiyavo), mobility rentals (YEYO), healthcare (QHMC Pro), cultural portals (KAPL), and community systems (SANA Online).",
    location: "Global · Remote",
    period: "Verified Portfolio",
    verifyUrl: "https://www.upwork.com/freelancers/~01005f4bf0075be12a",
    verifyLabel: "View Upwork Profile",
  },
  {
    id: "fidsor-engineering",
    context: "WORLD TRADE CENTRE, ISLAMABAD · FRONTEND DEVELOPER",
    title: "Full-Stack Frontend & .NET/Python Integrations",
    description:
      "Built responsive React.js interfaces and connected frontend applications with .NET and Python backend services, REST APIs, and database-driven workflows at FIDSOR.",
    location: "Islamabad, Pakistan",
    period: "Jun – Oct 2025",
    verifyUrl: "https://fidsor.com/",
    verifyLabel: "View FIDSOR",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What type of software projects do you work on?",
    answer: "Web applications, enterprise platforms and dashboards, APIs and backend systems, AI-powered features and chatbots, and business websites — for startups and established companies in the UAE, Saudi Arabia, Europe and elsewhere.",
  },
  {
    question: "Do you develop complete Full Stack applications?",
    answer: "Yes. I handle the frontend (React.js, Next.js, TypeScript), the backend and APIs (Node.js, PHP/Laravel, .NET, Python), the database, and deployment — so you work with one engineer from requirements to production.",
  },
  {
    question: "Do you build AI chatbots and AI agents?",
    answer: "Yes. I build custom chatbots and AI agents using LLM APIs, including agents that use tools and data through MCP (Model Context Protocol) or custom APIs, with API keys kept server-side.",
  },
  {
    question: "Can you integrate third-party APIs?",
    answer: "Yes — payments, CRMs, maps, messaging, authentication providers, CMSs such as Sanity, and internal company APIs, with proper error handling and validation.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. I currently work with a Dubai-based company and have delivered projects for clients in the UAE, Saudi Arabia, Europe and North America, working remotely with flexible overlap across time zones.",
  },
  {
    question: "Can you handle deployment and production setup?",
    answer: "Yes. I set up hosting on AWS, Azure or Vercel, configure DNS, domains and SSL, build CI/CD pipelines, and configure technical SEO, Google Search Console and GA4 event tracking before launch.",
  },
  {
    question: "Do you develop custom enterprise platforms?",
    answer: "Yes — admin panels, POS and retail systems, management dashboards and secure portals with role-based access, built to integrate with your existing systems and data.",
  },
];
