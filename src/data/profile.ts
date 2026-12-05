export interface ProfileStat {
  value?: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  companyUrl?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  details: string;
}

export const PROFILE = {
  brandShort: "Sana Lashari",
  name: "Sana Lashari",
  role: "Full Stack Engineer & AI Engineer",
  availability: "Available for international projects",
  headlinePrefix: "I Build",
  headlineMain: "Scalable Digital Products & Intelligent AI Solutions.",
  heroSummary:
    "Full Stack Engineer and AI Engineer with 5+ years of experience building production-ready web applications, enterprise platforms, AI-powered systems, and scalable digital experiences for international projects.",
  aboutLead:
    "I build complete digital products — from the first requirements call to a monitored production deployment. My work spans frontend architecture in React.js and Next.js, backend services and REST APIs in Node.js, PHP/Laravel, .NET and Python, database design, third-party integrations, and AI features such as LLM integrations, chatbots, AI agents and MCP-based tool connections.",
  aboutPhilosophy:
    "I treat delivery as part of engineering: cloud hosting on AWS, Azure and Vercel, DNS and domain setup, CI/CD pipelines for safe releases, and technical SEO with Google Analytics 4 event tracking — so the product a client signs off on is fast, measurable and maintainable. I care about understanding the business problem first, then choosing the simplest architecture that solves it well.",
  email: "sana.lashari03@gmail.com",
  /** Opens a Gmail compose window addressed to Sana (used by the "Hire Me" buttons). */
  gmailCompose:
    "https://mail.google.com/mail/?view=cm&fs=1&to=sana.lashari03@gmail.com&su=" +
    encodeURIComponent("Project inquiry from your portfolio") +
    "&body=" +
    encodeURIComponent("Hi Sana,\n\nI'd like to discuss a project with you.\n\nProject type:\nTimeline:\nBudget:\n\nThanks,"),
  phone: "+92 321 3926674",
  whatsapp: "+966 59 236 3362",
  whatsappUrl:
    "https://wa.me/966592363362?text=" + encodeURIComponent("Hi Sana, I found your portfolio and would like to discuss a project."),
  location: "Pakistan · Available for international projects",
  // Live address. Set NEXT_PUBLIC_SITE_URL (e.g. https://sanalashari.dev) once a custom domain is connected;
  // otherwise Vercel's production domain is used automatically.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://sanalasharidev.vercel.app"),
  resumePdf: "/sana_lashari.pdf",
  // Drop an unwatermarked portrait at /public/images/profile.jpg and set this path when ready.
  avatarImage: "/images/profile.jpg" as string | null,
  links: {
    upwork: "https://www.upwork.com/freelancers/~01005f4bf0075be12a",
    github: "https://github.com/sanalashari03",
    linkedin: "https://www.linkedin.com/in/sana-lashari-135999330/",
  },
  proofStats: [
    { value: "5+", label: "Years Experience" },
    { value: "9+", label: "Live Deployments" },
    { value: "12+", label: "GitHub Repositories" },
    { value: "UAE · KSA", label: "& International Clients" },
] satisfies ProfileStat[],
  heroTechTags: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PHP / Laravel",
    "AWS · Azure",
    "CI/CD",
    "AI Agents · MCP",
  ],
  experiences: [
    {
      id: "habibisoft",
      role: "Full Stack Engineer",
      company: "HabibiSoft",
      location: "Remote (Dubai, United Arab Emirates)",
      duration: "10/2025 – Present",
      companyUrl: "https://habibisoft.com/",
      summary:
        "Developing and maintaining scalable production web applications, enterprise dashboards, authentication flows, and backend API integrations for UAE and international clients.",
      highlights: [
        "Built responsive web applications using React.js, Next.js, TypeScript, PHP, and reusable UI component architectures.",
        "Integrated REST APIs, authentication flows, form validation, and end-to-end CRUD operations with backend services and databases.",
        "Translated Figma designs into pixel-perfect responsive dashboards, business interfaces, forms, and data-driven tables.",
        "Set up and maintain CI/CD pipelines, cloud hosting on AWS and Azure, and DNS/domain configuration for production releases.",
        "Optimized application performance, debugged full-stack integration bottlenecks, and collaborated through code reviews and production releases.",
      ],
      stack: ["React.js", "Next.js", "TypeScript", "PHP", "REST APIs", "MySQL", "AWS", "Azure", "CI/CD"],
    },
    {
      id: "fidsor",
      role: "Frontend Developer",
      company: "FIDSOR",
      location: "World Trade Centre, Islamabad, Pakistan",
      duration: "06/2025 – 10/2025",
      companyUrl: "https://fidsor.com/",
      summary:
        "Built responsive React.js web interfaces and connected frontend portals with .NET and Python-based backend APIs and database services.",
      highlights: [
        "Developed responsive web applications with React.js, JavaScript, HTML5, CSS3, and Bootstrap.",
        "Worked alongside .NET and Python backend services to integrate REST APIs, dynamic data handling, and database-driven workflows.",
        "Built reusable forms, tables, dashboards, and interactive client-facing interfaces with cross-browser compatibility.",
      ],
      stack: ["React.js", "JavaScript", ".NET", "Python", "REST APIs", "Bootstrap"],
    },
    {
      id: "hist",
      role: "Web Developer Intern",
      company: "Hidaya Institute of Science & Technology (HIST)",
      location: "Jamshoro, Pakistan",
      duration: "02/2025 – 06/2025",
      companyUrl: "https://www.histpk.org/",
      summary:
        "Engineered dynamic, database-driven web pages and CRUD modules using PHP, MySQL, HTML, CSS, JavaScript, and Bootstrap.",
      highlights: [
        "Built database-driven dynamic web applications using PHP and MySQL with full CRUD functionality.",
        "Implemented responsive desktop and mobile frontend components using HTML5, CSS3, JavaScript, and Bootstrap.",
        "Performed debugging, testing, and usability improvements across frontend interfaces and backend database queries.",
      ],
      stack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      id: "uos-bsit",
      degree: "BS in Information Technology",
      institution: "University of Sindh",
      location: "Jamshoro, Pakistan",
      duration: "02/2020 – 02/2024",
      details:
        "Four-year Bachelor of Science degree covering software engineering, web technologies, databases, algorithms, and systems architecture.",
    },
    {
      id: "bise-olevel",
      degree: "Secondary Education (O-Level)",
      institution: "BISE Larkana",
      location: "Larkana, Pakistan",
      duration: "2017 – 2019",
      details: "Foundational academic concentration in science and computing.",
    },
  ] satisfies EducationItem[],
};
