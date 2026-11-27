export const profile = {
  name: "Hossein Amirkhalili",
  title: "Full-stack developer",
  location: "Dublin area, Ireland",
  github: "https://github.com/amihos",
  siteUrl: "https://husotech.es",
  intro:
    "I build web products and keep them running. Three of them are in real use today: a restaurant ordering system taking card payments, a currency-exchange app with about 60 users, and a VPN service with about 25 paying customers.",
  about: [
    "I work mostly in TypeScript, React and Node.js on PostgreSQL. Each product I run has automated tests, CI/CD and its own cloud infrastructure, and I use AI coding assistants every day.",
    "Before software I spent ten years in finance and business analysis (MSc Finance, Trinity College Dublin; MBA). It means I understand the people who use internal tools for reporting, time tracking and sales, and I like building those tools well.",
  ],
};

export const experience = [
  {
    role: "Software developer & founder",
    org: "Self-employed",
    period: "2020 – present",
    text: "Building and running the products on this site.",
  },
  {
    role: "Finance manager",
    org: "Ilustria",
    period: "2020 – 2023",
    text: "Financial statements, tax and audits. Built the company's bookkeeping, reconciliation and cash-forecasting system.",
  },
  {
    role: "Senior analyst & founder",
    org: "Corporate consulting",
    period: "2010 – 2020",
    text: "Business-intelligence dashboards, forecasts, due diligence and valuations for client companies.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "Go", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "TanStack Query", "Lit", "Storybook", "PWAs"] },
  { group: "Backend & data", items: ["Node.js", "Hono", "Flask", "REST", "WebSockets", "PostgreSQL", "Supabase", "Prisma", "Redis"] },
  { group: "DevOps", items: ["GitHub Actions", "Docker", "Linux", "nginx", "Caddy", "Cloudflare", "AWS", "Vercel"] },
  { group: "Testing", items: ["Vitest", "Playwright", "pytest", "PHPUnit"] },
  { group: "Web & marketing", items: ["WordPress", "Google Analytics 4", "Technical SEO"] },
];
