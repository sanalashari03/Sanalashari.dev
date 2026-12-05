export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "AI & Automation"
  | "Enterprise"
  | "Business Platforms"
  | "Open Source & GitHub";

export interface PortfolioProject {
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  isCoreNine: boolean;
  tagline: string;
  description: string;
  role: string;
  contributions: string[];
  features: string[];
  technologies: string[];
  /** Screenshot path; leave empty to show a styled GitHub placeholder. */
  image: string;
  liveUrl: string;
  githubUrl?: string;
  caseStudySlug?: string;
  statusLabel: string;
}

export interface CaseStudy {
  slug: string;
  categoryLabel: string;
  engagementLabel: string;
  title: string;
  summary: string;
  focus: string;
  coreStack: string;
  contributionsCount: string;
  engagementType: string;
  industry: string;
  role: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  challenge: string[];
  approach: string[];
  contributions: string[];
  outcome: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full Stack",
  "AI & Automation",
  "Enterprise",
  "Business Platforms",
  "Open Source & GitHub",
];

export const ALL_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "ingenev",
    name: "INGENEV",
    category: "Enterprise",
    featured: true,
    isCoreNine: true,
    tagline: "Enterprise Modular Clean Energy & Microgrid Infrastructure",
    description:
      "Production enterprise platform for behind-the-meter modular clean energy and multi-megawatt BESS microgrid infrastructure (5–100 MW), featuring an interactive feasibility & cost-efficiency calculator.",
    role: "Full Stack & Frontend Engineering — UI architecture, interactive calculator flows, and responsive enterprise web delivery.",
    contributions: [
      "Built the Next.js enterprise website with content managed through Sanity CMS.",
      "Implemented the interactive 20-year feasibility and cost-modeling calculator.",
      "Integrated a 3D Blender product model into the solutions experience.",
      "Configured technical SEO, Google Analytics 4 event tracking and audiences, and domain/DNS for production.",
    ],
    features: [
      "5–100 MW modular power & BESS microgrid showcase",
      "Interactive 20-year feasibility & cost-efficiency calculator",
      "3D product visualization from a Blender model",
      "Sanity CMS for editable content",
      "GA4 events & audiences, technical SEO",
      "GDPR/CCPA compliant preference workflow",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "GA4"],
    image: "/images/projects/ingenev.png",
    liveUrl: "https://www.ingenevpower.com/",
    caseStudySlug: "ingenev-clean-energy-platform",
    statusLabel: "Live Production",
  },
  {
    slug: "habibisoft",
    name: "HabibiSoft",
    category: "Enterprise",
    featured: true,
    isCoreNine: true,
    tagline: "Enterprise Business Software, POS & Cloud Retail Platform",
    description:
      "Flagship digital platform for HabibiSoft (Dubai, UAE), powering retail, restaurant POS, kitchen display, and cloud enterprise operations with modern multi-device interfaces.",
    role: "Full Stack Engineer — Building production React/Next.js/PHP modules, dashboards, REST integrations, and responsive UI systems.",
    contributions: [
      "Developed reusable UI component systems and business dashboards across web modules.",
      "Connected frontend interfaces to PHP/REST backend APIs for real-time operations.",
      "Delivered authentication workflows, form validation, and multi-device responsiveness.",
    ],
    features: [
      "Multi-industry POS & retail management platform",
      "Real-time revenue, order, and customer analytics dashboards",
      "Role-based enterprise workflows and API connectivity",
      "Cloud-synced retail and hospitality operations",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "PHP", "MySQL", "REST APIs"],
    image: "/images/projects/habibisoft.jpg",
    liveUrl: "https://habibisoft.com/",
    caseStudySlug: "habibisoft-enterprise-platform",
    statusLabel: "Live Production",
  },
  {
    slug: "qiyavo",
    name: "Qiyavo",
    category: "AI & Automation",
    featured: true,
    isCoreNine: true,
    tagline: "Transparent Workforce Time, Attendance & AI Insights SaaS",
    description:
      "Modern SaaS platform for distributed teams tracking live attendance, focus sessions, project activity, timesheets, and AI-powered productivity insights across Windows, macOS, and Linux.",
    role: "Full Stack Engineering — SaaS frontend architecture, interactive product board previews, and AI-ready data interfaces.",
    contributions: [
      "Built conversion-focused SaaS landing interfaces with interactive live-board previews.",
      "Engineered structured multi-language, accessibility, and responsive layout patterns.",
      "Integrated dynamic analytics visualizations for focus time and team activity.",
    ],
    features: [
      "Live team activity & session status board",
      "Focus time, attendance, and timesheet reporting",
      "AI insights with transparent employee-visible controls",
      "Cross-platform desktop agent & web SaaS ecosystem",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "AI Insights"],
    image: "/images/projects/qiyavo.png",
    liveUrl: "https://qiyavo.com/",
    caseStudySlug: "qiyavo-workforce-saas",
    statusLabel: "Live Production",
  },
  {
    slug: "habibisoft-api-authentication",
    name: "HabibiSoft API Authentication",
    category: "Full Stack",
    featured: false,
    isCoreNine: true,
    tagline: "Enterprise API Gateway & Authentication Portal",
    description:
      "Dedicated authentication and token gateway service (api.habibisoft.ae) securing API consumers, multi-tenant client sessions, and backend integrations across the HabibiSoft ecosystem.",
    role: "Full Stack & API Developer — Authentication flows, token handling, endpoint documentation UI, and backend-frontend security integration.",
    contributions: [
      "Implemented secure authentication & session validation flows for client apps.",
      "Built structured API portal views and standardized JSON request/response contracts.",
      "Verified role-based access controls and cross-origin integration reliability.",
    ],
    features: [
      "Centralized authentication & session issuance",
      "Multi-tenant RBAC and token verification",
      "Production REST API gateway for POS & web apps",
      "Secure credential and validation pipelines",
    ],
    technologies: ["REST APIs", ".NET / PHP", "Authentication", "TypeScript", "MySQL"],
    image: "/images/projects/habibisoft-api.jpg",
    liveUrl: "https://api.habibisoft.ae/Authentication/index",
    caseStudySlug: "habibisoft-api-authentication-gateway",
    statusLabel: "Live API Portal",
  },
  {
    slug: "habibisoft-cloud-pos",
    name: "HabibiSoft Cloud POS",
    category: "Enterprise",
    featured: false,
    isCoreNine: true,
    tagline: "Web-Based Point of Sale for Retail & Restaurants",
    description:
      "Browser-based point-of-sale application in the HabibiSoft cloud suite (api.habibisoft.ae), used by UAE retail and hospitality businesses for sales, orders and checkout. Access is behind the HabibiSoft sign-in.",
    role: "Full Stack Engineer — POS interface screens, sale/checkout flows, and integration with the HabibiSoft authentication and REST API layer.",
    contributions: [
      "Built responsive POS screens for product selection, cart and checkout.",
      "Connected sale flows to HabibiSoft REST APIs and the shared authentication gateway.",
      "Worked on form validation, data handling and production bug fixing.",
    ],
    features: [
      "Web-based sales and checkout terminal",
      "Secured by the HabibiSoft sign-in and role-based access",
      "Connected to cloud retail and order data",
      "Works across desktop and tablet screens",
    ],
    technologies: ["React.js", "TypeScript", "PHP", "REST APIs", "MySQL"],
    image: "/images/projects/habibisoft-pos.jpg",
    liveUrl: "https://api.habibisoft.ae/Sale/POS/1/1",
    statusLabel: "Live · Client Login",
  },
  {
    slug: "fidsor",
    name: "FIDSOR",
    category: "Business Platforms",
    featured: false,
    isCoreNine: true,
    tagline: "Custom Software, Cloud & AI Business Solutions Platform",
    description:
      "Corporate platform and digital engineering ecosystem for FIDSOR (World Trade Centre, Islamabad & international offices), delivering custom web platforms, cloud solutions, and business software.",
    role: "Frontend Engineer — Responsive React.js UI components, .NET & Python backend API integration, and production web engineering.",
    contributions: [
      "Developed reusable React.js components, dashboards, forms, and interactive views.",
      "Integrated REST APIs powered by .NET and Python backend services.",
      "Improved cross-browser consistency, usability, and code maintainability.",
    ],
    features: [
      "Enterprise service & cloud product showcase",
      "Full-stack integration with .NET & Python backends",
      "Responsive modular component architecture",
      "Production testing and UI performance tuning",
    ],
    technologies: ["React.js", "JavaScript", ".NET", "Python", "REST APIs", "Bootstrap"],
    image: "/images/projects/fidsor.jpg",
    liveUrl: "https://fidsor.com/",
    statusLabel: "Live Website",
  },
  {
    slug: "yeyo-rental",
    name: "YEYO Rental",
    category: "Business Platforms",
    featured: false,
    isCoreNine: true,
    tagline: "Vehicle Rental & Mobility Fleet Booking Platform",
    description:
      "Dedicated vehicle rental and fleet reservation portal (rental.yeyocar.com) supporting fleet browsing, trip booking workflows, and mobility operations within the YEYO Car ecosystem.",
    role: "Full Stack Web Developer — Booking UI flows, responsive fleet interfaces, API integration, and database-backed operations.",
    contributions: [
      "Built responsive vehicle listing, reservation, and customer booking interfaces.",
      "Connected frontend booking flows with backend fleet and availability APIs.",
      "Ensured reliable validation, mobile usability, and clean state handling.",
    ],
    features: [
      "Interactive vehicle catalog & rental availability",
      "Streamlined reservation & pricing workflow",
      "Fleet status tracking & dispatch coordination",
      "Mobile-first responsive booking interface",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "REST APIs", "Tailwind CSS"],
    image: "/images/projects/yeyo-rental.jpg",
    liveUrl: "https://rental.yeyocar.com/",
    statusLabel: "Live Portal",
  },
  {
    slug: "qhmc-pro",
    name: "QHMC Pro",
    category: "Enterprise",
    featured: false,
    isCoreNine: true,
    tagline: "Quality Homecare Management System Portal",
    description:
      "Production healthcare operations and homecare management system (qhmcpro.com) providing secure staff authentication, patient/homecare agency workflows, and role-based portal access.",
    role: "Full Stack Developer — Authentication UI, portal access workflows, backend integration, and responsive cross-device layout.",
    contributions: [
      "Built clean, accessible authentication and agency portal entry interfaces.",
      "Integrated backend login verification, session persistence, and password recovery flows.",
      "Delivered responsive layout tested for healthcare operations teams.",
    ],
    features: [
      "Agency-grade secure login & password recovery",
      "Role-based access to homecare agency modules",
      "Clean glassmorphic authentication UI",
      "Production deployment for Jaber Bin Ali Group",
    ],
    technologies: ["React.js", "JavaScript", "PHP / .NET", "MySQL", "REST APIs"],
    image: "/images/projects/qhmc-pro.png",
    liveUrl: "https://qhmcpro.com/",
    statusLabel: "Live Portal",
  },
  {
    slug: "kapl",
    name: "KAPL",
    category: "Business Platforms",
    featured: false,
    isCoreNine: true,
    tagline: "King Abdulaziz Public Library Bilingual Cultural Portal",
    description:
      "Official bilingual (English/Arabic) digital portal for King Abdulaziz Public Library (kapl.org.sa/en), showcasing library services, cultural heritage archives, media center, search, and e-participation.",
    role: "Frontend & Web Engineer — Bilingual responsive layout, navigation architecture, accessibility widgets, and portal UI implementation.",
    contributions: [
      "Engineered responsive multilingual English/Arabic portal layout & navigation.",
      "Built structured service directories, search interactions, and media sections.",
      "Ensured accessible interaction patterns and smooth cross-device rendering.",
    ],
    features: [
      "Bilingual English / Arabic (RTL & LTR) experience",
      "Library catalog search, store & e-participation links",
      "Accessibility toolbar & responsive multi-column menus",
      "Cultural heritage, programs & media showcase",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "i18n", "Responsive UI"],
    image: "/images/projects/kapl.png",
    liveUrl: "https://kapl.org.sa/en",
    caseStudySlug: "kapl-bilingual-cultural-portal",
    statusLabel: "Live Institution Portal",
  },
  {
    slug: "sana-online",
    name: "SANA Online",
    category: "Business Platforms",
    featured: false,
    isCoreNine: true,
    tagline: "Sindhi Association of North America Community Platform",
    description:
      "Official community web portal for the Sindhi Association of North America (sanaonline.org), managing member registration, annual conventions, donations, publications, and community programs.",
    role: "Full Stack Web Developer — Portal development, CMS/WordPress & custom web integration, event & membership flows, and production maintenance.",
    contributions: [
      "Developed and maintained responsive community pages, navigation menus, and media showcases.",
      "Supported convention registration, membership workflows, and donation/program pages.",
      "Improved site performance, SEO structure, and content maintainability.",
    ],
    features: [
      "Membership directory & convention portals",
      "Donations, community relief programs & media gallery",
      "Responsive multi-level navigation & event banners",
      "SEO-structured non-profit content architecture",
    ],
    technologies: ["PHP", "WordPress", "JavaScript", "MySQL", "SEO", "Responsive CSS"],
    image: "/images/projects/sana-online.png",
    liveUrl: "https://sanaonline.org/",
    statusLabel: "Live Community Portal",
  },
  {
    slug: "mprog",
    name: "MPROG — Mobile Product Genius",
    category: "Business Platforms",
    featured: true,
    isCoreNine: false,
    tagline: "Multilingual Corporate Website for International Automotive Consulting",
    description:
      "Corporate website for Mobile Product Genius, an automotive training, consulting and VIP-event company working across Europe, the Middle East and North Africa — with a full English and German language experience.",
    role: "Frontend / Full Stack Developer — site build, multilingual EN/DE structure, responsive UI and Vercel deployment.",
    contributions: [
      "Built the Next.js website with a premium dark visual style and video-led hero.",
      "Implemented the English/German language switcher across pages.",
      "Structured detailed service content (training, consulting, events) for clear navigation.",
      "Deployed and configured the site on Vercel.",
    ],
    features: [
      "English & German language experience",
      "Service sections for training, consulting and VIP events",
      "Responsive layout across desktop, tablet and mobile",
      "Request/contact call-to-action flow",
    ],
    technologies: ["Next.js", "React.js", "i18n (EN/DE)", "Vercel"],
    image: "/images/projects/mprog.jpg",
    liveUrl: "https://mprog-website.vercel.app/",
    caseStudySlug: "mprog-multilingual-corporate-website",
    statusLabel: "Live Website",
  },
  {
    slug: "dubai-landscaping",
    name: "Dubai Landscaping UAE",
    category: "Business Platforms",
    featured: false,
    isCoreNine: false,
    tagline: "Luxury UAE Landscaping & Outdoor Architecture Website",
    description:
      "Modern React + TypeScript web application for a Dubai luxury landscaping firm featuring before/after comparison sliders, project galleries, service breakdowns, and quote inquiries.",
    role: "Full Stack Frontend Developer — Complete UI architecture, interactive sliders, and Vercel deployment.",
    contributions: [
      "Built with React 19, TypeScript, Tailwind CSS, Material UI, Swiper, and React Compare Slider.",
      "Designed luxury dark-emerald & gold visual hierarchy tailored to UAE clientele.",
      "Deployed and verified live on Vercel.",
    ],
    features: [
      "Interactive before/after landscape comparison slider",
      "Service showcase & portfolio carousel",
      "Quote request workflow & mobile responsive layout",
    ],
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Material UI", "Vite"],
    image: "/images/projects/dubai-landscaping.png",
    liveUrl: "https://dubai-landscaping-website.vercel.app",
    githubUrl: "https://github.com/sanalashari03/dubai-landscaping-website",
    statusLabel: "Live + Open Source",
  },
  {
    slug: "healthcare-portal",
    name: "Healthcare Management Portal",
    category: "Full Stack",
    featured: false,
    isCoreNine: false,
    tagline: "Dual-Portal Healthcare Facility & Shift Management Dashboard",
    description:
      "Dual-portal React 19 application enabling healthcare facilities and professionals to coordinate active shifts, compliance, staff availability, and coverage analytics.",
    role: "Frontend & UI Engineer — Dual-portal dashboard architecture, Framer Motion interactions, and Recharts analytics.",
    contributions: [
      "Architected separate Facility and Professional portal views with shared UI primitives.",
      "Implemented shift analytics charts with Recharts and smooth animations with Framer Motion.",
      "Deployed live production preview on Vercel.",
    ],
    features: [
      "Facility & Professional dual-portal workflows",
      "Interactive shift scheduling & compliance tracking",
      "Real-time coverage charts with Recharts",
    ],
    technologies: ["React 19", "Framer Motion", "Recharts", "Tailwind CSS", "Vite"],
    image: "/images/projects/healthcare-portal.jpg",
    liveUrl: "https://healthcare-management-professional.vercel.app",
    githubUrl:
      "https://github.com/sanalashari03/Healthcare-Management-Professional-Portal-Dashboard",
    statusLabel: "Live + Open Source",
  },
  {
    slug: "ovatify-music-platform",
    name: "Ovatify AI Music Platform",
    category: "AI & Automation",
    featured: false,
    isCoreNine: false,
    tagline: "Laravel & React Music Creation, AI Tracks & Marketplace",
    description:
      "Full-stack music creation and rights marketplace built with Laravel, Blade, and React, featuring AI-powered track creation workflows, beats/vocals marketplace, and creator analytics.",
    role: "Full Stack Developer — Laravel backend, MySQL database schema, authentication, and dark-mode creator dashboard.",
    contributions: [
      "Built creator dashboard tracking earnings, published tracks, drafts, and verification.",
      "Implemented AI-assisted track generation flow and marketplace listing features.",
      "Engineered Laravel authentication, email verification, and database migrations.",
    ],
    features: [
      "AI-powered track creation workflow",
      "Creator earnings & rights investment dashboard",
      "Marketplace for beats, vocals & bundles",
    ],
    technologies: ["Laravel", "PHP", "Blade", "React", "MySQL", "Tailwind CSS"],
    image: "/images/projects/ovatify.jpg",
    liveUrl: "https://github.com/sanalashari03/ovatify-music-platform",
    githubUrl: "https://github.com/sanalashari03/ovatify-music-platform",
    caseStudySlug: "ovatify-ai-music-marketplace",
    statusLabel: "Open Source Full Stack",
  },
  {
    slug: "napco-uae",
    name: "NAPCO UAE — Auto Parts",
    category: "Business Platforms",
    featured: false,
    isCoreNine: false,
    tagline: "National Auto Parts Co. — UAE Land Rover Parts Specialist",
    description:
      "Official web platform for National Auto Parts Co. (NAPCO), UAE specialist in genuine, OEM, and aftermarket Land Rover components since 1963 across multiple UAE branches.",
    role: "Full Stack Frontend Developer — Multi-section product catalog, brand showcase, and production deployment.",
    contributions: [
      "Built responsive parts catalog and brand showcase with React, Vite, and Tailwind CSS.",
      "Implemented branch navigation, interactive product highlights, and contact flows.",
      "Deployed live production build.",
    ],
    features: [
      "OEM, genuine & aftermarket parts catalog",
      "UAE branch locations & contact integration",
      "High-contrast responsive product showcase",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    image: "/images/projects/napco-uae.png",
    liveUrl: "https://deepskyblue-spider-361301.hostingersite.com/",
    githubUrl: "https://github.com/sanalashari03/national-auto-parts",
    statusLabel: "Live + Open Source",
  },
  {
    slug: "fleetops-vms",
    name: "FleetOps-VMS",
    category: "Full Stack",
    featured: false,
    isCoreNine: false,
    tagline: "Vehicle Management System & Live GPS Tracking",
    description:
      "Full-stack Vehicle Management & Live Tracking platform built with PHP (CodeIgniter), MySQL, RBAC, trip logic, and interactive Leaflet.js geofencing maps.",
    role: "Full Stack Developer — Backend RBAC, trip booking logic, and real-time Leaflet map frontend.",
    contributions: [
      "Implemented role-based access control (RBAC) and vendor/booking management in CodeIgniter.",
      "Built live vehicle tracking, geofencing overlays, and map controls with Leaflet.js.",
      "Designed relational MySQL schema for fleets, trips, and vendors.",
    ],
    features: [
      "Live Leaflet.js map tracking & geofencing",
      "Role-based access control (RBAC)",
      "Fleet, booking & vendor management workflows",
    ],
    technologies: ["PHP", "CodeIgniter", "MySQL", "Leaflet.js", "Bootstrap", "jQuery"],
    image: "/images/projects/fleetops.svg",
    liveUrl: "https://github.com/sanalashari03/FleetOps-VMS",
    githubUrl: "https://github.com/sanalashari03/FleetOps-VMS",
    statusLabel: "Open Source System",
  },
  {
    slug: "alsaadi-scrap",
    name: "Al Saadi Scrap TS",
    category: "Business Platforms",
    featured: false,
    isCoreNine: false,
    tagline: "UAE Industrial Scrap & Sustainable Recycling Platform",
    description:
      "TypeScript + React business platform for Al Saadi Scrap across the UAE, presenting sustainable recycling operations, industrial gallery, licensing info, and quote inquiries.",
    role: "Frontend Engineer — TypeScript React architecture, responsive sections, and Vercel deployment.",
    contributions: [
      "Developed strongly-typed React + TypeScript interface with Tailwind CSS and Lucide icons.",
      "Implemented service overview, license download, and quote CTA flows.",
      "Deployed live on Vercel.",
    ],
    features: [
      "Service & sustainability showcase",
      "License download & quote inquiry workflow",
      "Responsive TypeScript + Tailwind UI",
    ],
    technologies: ["TypeScript", "React.js", "Tailwind CSS", "Vite"],
    image: "/images/projects/alsaadi-scrap.png",
    liveUrl: "https://alsaadi-scrap-ts.vercel.app",
    githubUrl: "https://github.com/sanalashari03/alsaadi-scrap-ts",
    statusLabel: "Live + Open Source",
  },
  {
    slug: "personal-portfolio-app",
    name: "Personal Portfolio (Full Stack)",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "React + Express Portfolio with REST API",
    description:
      "Full-stack personal portfolio built with React, TypeScript, Express, Drizzle ORM and SQLite, serving projects, skills and experience through REST API endpoints.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with React, TypeScript, Express, Drizzle ORM, SQLite", "Public source code on GitHub"],
    technologies: ["React", "TypeScript", "Express", "Drizzle ORM", "SQLite"],
    image: "/images/projects/personal-portfolio.jpg",
    liveUrl: "https://personal-portfolio-five-ivory-50.vercel.app/",
    githubUrl: "https://github.com/sanalashari03/personal-portfolio",
    statusLabel: "Live · Open Source",
  },
  {
    slug: "habibi-pos-monorepo",
    name: "Habibi POS Monorepo",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "TypeScript Monorepo: Express 5 API, PostgreSQL & POS Frontend",
    description:
      "TypeScript pnpm monorepo containing an Express 5 API server, PostgreSQL schema with Drizzle ORM, OpenAPI client code generation with Orval, and Habibi POS frontend artifacts.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with TypeScript, Express 5, PostgreSQL, Drizzle ORM, pnpm", "Public source code on GitHub"],
    technologies: ["TypeScript", "Express 5", "PostgreSQL", "Drizzle ORM", "pnpm"],
    image: "/images/projects/covers/habibi-pos-monorepo.svg",
    liveUrl: "https://github.com/sanalashari03/website",
    githubUrl: "https://github.com/sanalashari03/website",
    statusLabel: "Open Source",
  },
  {
    slug: "sanalashari-dev",
    name: "Sanalashari.dev",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "Source Code of This Portfolio",
    description:
      "Source repository for this portfolio: Next.js App Router, TypeScript, Tailwind CSS and Framer Motion, with live GitHub integration, SEO and GA4 analytics.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with Next.js, TypeScript, Tailwind CSS, Framer Motion", "Public source code on GitHub"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/projects/covers/sanalashari-dev.svg",
    liveUrl: "https://github.com/sanalashari03/Sanalashari.dev",
    githubUrl: "https://github.com/sanalashari03/Sanalashari.dev",
    statusLabel: "Open Source",
  },
  {
    slug: "blogar-app",
    name: "BLOGAR App",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "Next.js Blog Frontend",
    description:
      "Next.js blog frontend built to practise modern React component patterns, routing and page layouts.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with Next.js, React, JavaScript", "Public source code on GitHub"],
    technologies: ["Next.js", "React", "JavaScript"],
    image: "/images/projects/covers/blogar-app.svg",
    liveUrl: "https://github.com/sanalashari03/BLOGAR_App",
    githubUrl: "https://github.com/sanalashari03/BLOGAR_App",
    statusLabel: "Open Source",
  },
  {
    slug: "nature-website",
    name: "Nature Website (PHP CMS)",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "Multi-Page PHP & MySQL Blog and CMS",
    description:
      "Dynamic multi-page blog and CMS website with authentication, post management, comments and feedback modules, built with PHP and MySQL.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with PHP, MySQL, HTML, CSS, JavaScript", "Public source code on GitHub"],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/images/projects/covers/nature-website.svg",
    liveUrl: "https://github.com/sanalashari03/Nature-website",
    githubUrl: "https://github.com/sanalashari03/Nature-website",
    statusLabel: "Open Source",
  },
  {
    slug: "laravel-crud-application",
    name: "Laravel CRUD Application",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "Full-Stack Laravel CRUD with Eloquent & Blade",
    description:
      "Laravel application demonstrating complete Create, Read, Update and Delete workflows with Eloquent ORM, routing, validation and Blade templates.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with PHP, Laravel, Blade, MySQL", "Public source code on GitHub"],
    technologies: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "/images/projects/covers/laravel-crud-application.svg",
    liveUrl: "https://github.com/sanalashari03/CRUD_application",
    githubUrl: "https://github.com/sanalashari03/CRUD_application",
    statusLabel: "Open Source",
  },
  {
    slug: "react-first-project",
    name: "React First Project",
    category: "Open Source & GitHub",
    featured: false,
    isCoreNine: false,
    tagline: "React + Vite Starter",
    description:
      "React and Vite project exploring JSX composition, component state and props.",
    role: "Sole developer — planning, implementation and repository maintenance.",
    contributions: [
      "Designed the project structure and implemented the features end to end.",
      "Published the full source code publicly on GitHub.",
    ],
    features: ["Built with React, Vite, JavaScript", "Public source code on GitHub"],
    technologies: ["React", "Vite", "JavaScript"],
    image: "/images/projects/covers/react-first-project.svg",
    liveUrl: "https://github.com/sanalashari03/react-first-project",
    githubUrl: "https://github.com/sanalashari03/react-first-project",
    statusLabel: "Open Source",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "mprog-multilingual-corporate-website",
    categoryLabel: "Corporate · Multilingual · Automotive",
    engagementLabel: "Corporate Website",
    title: "Building a Multilingual Corporate Website for an International Automotive Consultancy",
    summary:
      "A premium English/German corporate website for Mobile Product Genius, presenting automotive training, retail consulting and VIP event services to brands across Europe, the Middle East and North Africa.",
    focus: "Frontend & Multilingual UX",
    coreStack: "Next.js, i18n",
    contributionsCount: "4 key areas",
    engagementType: "Website Delivery",
    industry: "Automotive · Training & Consulting",
    role: "Built the Next.js website, the English/German language experience, the responsive layouts for long-form service content, and the Vercel deployment.",
    technologies: ["Next.js", "React.js", "i18n (EN/DE)", "Vercel"],
    liveUrl: "https://mprog-website.vercel.app/",
    image: "/images/projects/mprog.jpg",
    challenge: [
      "The company serves premium automotive brands in several regions, so the site needed to feel as polished as the brands it works with.",
      "Content had to be available in both English and German without duplicating page structures or breaking layouts when text length changes between languages.",
      "Three detailed service lines (training & coaching, retail consulting, events & VIP services) each contain many sub-services that had to stay easy to scan.",
    ],
    approach: [
      "Used Next.js with a shared page structure and a language switcher so English and German content render through the same components.",
      "Designed a dark, premium visual system with a video-led hero, clear typographic hierarchy and restrained gold accents.",
      "Grouped each service line into titled sub-sections with short bullet lists, so long content reads quickly on mobile and desktop.",
    ],
    contributions: [
      "Next.js page architecture and reusable section components.",
      "English/German language switching across the site.",
      "Responsive layouts for hero, statistics, philosophy, strengths and service sections.",
      "Production deployment on Vercel.",
    ],
    outcome: [
      "A live bilingual website at mprog-website.vercel.app presenting the company's services in English and German.",
      "A component structure that lets new services or languages be added without redesigning pages.",
    ],
  },
  {
    slug: "ingenev-clean-energy-platform",
    categoryLabel: "Enterprise · Clean Energy · SaaS",
    engagementLabel: "Production Web Platform",
    title: "Engineering an Enterprise Modular Clean Energy & Feasibility Platform",
    summary:
      "A high-performance production web platform for behind-the-meter industrial microgrids (5–100 MW), featuring an interactive feasibility and cost-modeling calculator.",
    focus: "Full Stack & Frontend UI",
    coreStack: "Next.js, TypeScript",
    contributionsCount: "5 key areas",
    engagementType: "Production Delivery",
    industry: "Clean Energy · Industrial Infrastructure",
    role: "Engineered the responsive frontend architecture, interactive calculator flows, and clear technical storytelling for enterprise buyers evaluating 5–100 MW microgrid infrastructure.",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Blender (3D)", "Google Analytics 4", "Vercel"],
    liveUrl: "https://www.ingenevpower.com/",
    image: "/images/projects/ingenev.png",
    challenge: [
      "Enterprise industrial buyers evaluating behind-the-meter power pods and BESS microgrids needed clear technical metrics (uptime, native DC output, deployment timeline) alongside a fast interactive feasibility calculator.",
      "The platform had to communicate mission-critical reliability cleanly across desktop and mobile without slow layout shifts or heavy script bottlenecks.",
    ],
    approach: [
      "Structured the landing and solution hierarchy around measurable engineering metrics and direct paths into the feasibility calculator and contact workflow.",
      "Built modular React and TypeScript UI components paired with responsive Tailwind styling and compliance-ready preference controls.",
    ],
    contributions: [
      "Next.js site architecture with content modelled and managed in Sanity CMS.",
      "Interactive 20-year feasibility calculator for energy cost and savings modelling.",
      "3D Blender product model integrated into the solutions page.",
      "Technical SEO, Google Analytics 4 event tracking and audience configuration.",
      "Production deployment with domain and DNS configuration.",
      "Responsive hero and technical specification sections optimized for clarity and contrast.",
      "Componentized UI primitives ensuring consistent typography and spacing.",
      "Cross-browser verification and fast page load optimization.",
      "Accessible navigation and GDPR/CCPA preference handling.",
    ],
    outcome: [
      "Live production deployment serving mission-critical infrastructure prospects at ingenevpower.com.",
      "Clear user funnel connecting technical specifications directly to feasibility calculations and sales inquiries.",
    ],
  },
  {
    slug: "habibisoft-enterprise-platform",
    categoryLabel: "Enterprise · POS · Cloud Software",
    engagementLabel: "Full Stack Engineering",
    title: "Building Scalable Web Applications & Dashboards for HabibiSoft UAE",
    summary:
      "End-to-end frontend and backend web application engineering across business dashboards, POS product interfaces, REST API integrations, and production client systems.",
    focus: "Full Stack Engineering",
    coreStack: "React.js, Next.js, PHP",
    contributionsCount: "6 key areas",
    engagementType: "Ongoing Production Team",
    industry: "Enterprise SaaS · Retail & Hospitality POS",
    role: "Full Stack Engineer building responsive dashboards, authentication flows, REST API integrations, and database-driven CRUD workflows for UAE clients.",
    technologies: ["React.js", "Next.js", "TypeScript", "PHP", "MySQL", "REST APIs"],
    liveUrl: "https://habibisoft.com/",
    image: "/images/projects/habibisoft.jpg",
    challenge: [
      "Enterprise POS and business software clients require responsive interfaces across desktop terminals, tablets, and web portals backed by consistent API and database state.",
      "Multiple active client interfaces needed reusable component patterns so new dashboards, tables, and authentication flows could ship without regressions.",
    ],
    approach: [
      "Designed reusable React and Next.js component systems translating Figma designs directly into responsive production interfaces.",
      "Connected frontend views seamlessly to PHP and REST backend endpoints with structured form validation, error states, and reliable CRUD handling.",
    ],
    contributions: [
      "Figma-to-production UI implementation across multi-screen business dashboards and data tables.",
      "REST API integration connecting frontend apps with PHP and database services.",
      "Authentication, session flows, and end-to-end CRUD operations.",
      "Performance tuning using reusable React/Next.js patterns.",
      "Full-stack debugging across frontend state and backend API responses.",
      "Collaborative code reviews, Git/GitHub workflows, and production deployments.",
    ],
    outcome: [
      "Reliable production delivery across HabibiSoft's UAE software suite and client-facing platforms.",
      "Reduced UI duplication and faster feature turnaround through shared component libraries.",
    ],
  },
  {
    slug: "qiyavo-workforce-saas",
    categoryLabel: "B2B SaaS · Analytics · AI Insights",
    engagementLabel: "SaaS Web Platform",
    title: "Delivering a Transparent Workforce Analytics & Time-Tracking SaaS Interface",
    summary:
      "Conversion-focused SaaS platform featuring live team board previews, focus-session analytics, multi-language support, and AI-assisted workforce insights.",
    focus: "SaaS Frontend & UX",
    coreStack: "Next.js, React, TypeScript",
    contributionsCount: "5 key areas",
    engagementType: "Production SaaS",
    industry: "Workforce SaaS · Productivity Analytics",
    role: "Built responsive SaaS product sections, interactive live board previews, and clean data presentation for global distributed teams.",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "AI Insights"],
    liveUrl: "https://qiyavo.com/",
    image: "/images/projects/qiyavo.png",
    challenge: [
      "Workforce tracking tools often struggle to communicate transparency and real-time utility before signup.",
      "Prospects needed to immediately inspect how live team status, focus time, and project breakdowns work without signing up for a call first.",
    ],
    approach: [
      "Created an interactive live-board showcase and walkthrough preview highlighting real-time attendance, focus metrics, and transparent employee visibility.",
      "Structured accessible navigation, multi-language readiness, and clear conversion actions across desktop and mobile.",
    ],
    contributions: [
      "Interactive live team status and focus-session preview cards.",
      "Multi-section SaaS layout covering features, solutions, pricing, and downloads.",
      "Accessible navigation controls, keyboard focus management, and theme structure.",
      "Responsive layout engineering across viewports.",
      "Production SEO metadata and clean semantic markup.",
    ],
    outcome: [
      "Live SaaS web presence at qiyavo.com communicating product transparency and real-time analytics at a glance.",
    ],
  },
  {
    slug: "habibisoft-api-authentication-gateway",
    categoryLabel: "Backend · Security · REST APIs",
    engagementLabel: "API Gateway Service",
    title: "Designing a Production API Authentication Gateway for Multi-Tenant Apps",
    summary:
      "Centralized authentication and session verification gateway (api.habibisoft.ae) serving enterprise client applications and POS deployments.",
    focus: "API & Auth Engineering",
    coreStack: "REST APIs, Auth, .NET / PHP",
    contributionsCount: "4 key areas",
    engagementType: "Production Infrastructure",
    industry: "Enterprise API · SaaS Security",
    role: "Worked on authentication endpoints, client API integration, token/session handling, and portal usability.",
    technologies: ["REST APIs", "PHP / .NET", "MySQL", "Authentication", "TypeScript"],
    liveUrl: "https://api.habibisoft.ae/Authentication/index",
    image: "/images/projects/habibisoft-api.svg",
    challenge: [
      "Distributed frontend and POS clients needed a single authoritative authentication portal and REST token endpoint.",
    ],
    approach: [
      "Standardized authentication request/response flows, role-based token validation, and clear portal entry points at api.habibisoft.ae.",
    ],
    contributions: [
      "Authentication portal and endpoint integration workflows.",
      "Form validation and secure session token exchange.",
      "Consistent API error states for client applications.",
      "End-to-end integration testing across consuming apps.",
    ],
    outcome: [
      "Unified production authentication gateway powering client applications across the UAE.",
    ],
  },
  {
    slug: "kapl-bilingual-cultural-portal",
    categoryLabel: "Institutional · Bilingual · Portal",
    engagementLabel: "Institutional Web Platform",
    title: "Building a Bilingual Digital Portal for King Abdulaziz Public Library",
    summary:
      "Accessible English and Arabic cultural knowledge portal supporting library services, catalog search, media center, and e-participation workflows.",
    focus: "Multilingual Frontend & Portal",
    coreStack: "React, Next.js, i18n",
    contributionsCount: "4 key areas",
    engagementType: "Institutional Delivery",
    industry: "Public Institution · Cultural Heritage",
    role: "Implemented responsive bilingual layouts, structured service menus, search navigation, and cross-device accessibility.",
    technologies: ["React.js", "Next.js", "TypeScript", "i18n", "Accessibility"],
    liveUrl: "https://kapl.org.sa/en",
    image: "/images/projects/kapl.png",
    challenge: [
      "A major national cultural institution required seamless switching between English (LTR) and Arabic (RTL) while exposing deep service hierarchies cleanly.",
    ],
    approach: [
      "Built structured dropdown navigation, responsive service sections, search workflows, and accessible controls suitable for diverse public audiences.",
    ],
    contributions: [
      "Bilingual LTR/RTL layout consistency.",
      "Multi-level institutional navigation and search UX.",
      "Accessible visual hierarchy and contrast compliance.",
      "Responsive gallery and publication showcase.",
    ],
    outcome: [
      "Production bilingual portal live at kapl.org.sa serving researchers, families, and library visitors.",
    ],
  },
  {
    slug: "ovatify-ai-music-marketplace",
    categoryLabel: "AI Engineering · Laravel · React",
    engagementLabel: "Open Source Full Stack",
    title: "Architecting Ovatify: AI-Powered Music Creation & Marketplace Platform",
    summary:
      "Full-stack Laravel + React creator platform combining AI-assisted music track generation, rights/earnings dashboards, and a beats/vocals marketplace.",
    focus: "Full Stack & AI Integration",
    coreStack: "Laravel, PHP, React",
    contributionsCount: "5 key areas",
    engagementType: "Full Stack Build",
    industry: "Creator Economy · AI Audio",
    role: "Built the end-to-end Laravel + React architecture, database schema, authentication/verification flows, creator analytics dashboard, and AI track creation interface.",
    technologies: ["Laravel", "PHP", "Blade", "React", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/sanalashari03/ovatify-music-platform",
    image: "/images/projects/ovatify.jpg",
    challenge: [
      "Independent creators needed one unified dark-mode studio workspace to generate AI-assisted tracks, manage rights/investments, and sell beats or vocals.",
    ],
    approach: [
      "Paired a structured Laravel MVC + MySQL backend with a sleek dark-themed dashboard UI for track publishing, verification, and marketplace commerce.",
    ],
    contributions: [
      "Creator dashboard tracking publishes, drafts, and earnings.",
      "AI-assisted track creation flow integrated into the creator hub.",
      "Marketplace browsing across beats, vocals, loops, and bundles.",
      "Secure sign-up, login, and email verification pipeline.",
      "Relational MySQL database setup and Blade/React UI templates.",
    ],
    outcome: [
      "Complete open-source full-stack architecture demonstrating Laravel, React, database design, and AI workflow integration.",
    ],
  },
];
