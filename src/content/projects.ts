export type Project = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  link?: { label: string; href: string };
  highlights: string[];
  stack: string[];
  summary: string;
  status: "live" | "beta" | "finished";
  statusText: string;
  metric?: { value: string; label: string };
  details: { heading: string; points: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "blue-orchid",
    status: "live",
    statusText: "Live since August 2026",
    metric: { value: "44", label: "paid orders" },
    name: "Blue Orchid",
    tagline: "Online ordering platform for a Dublin restaurant",
    role: "Freelance developer",
    period: "Mar 2026 – present",
    link: { label: "order.blueorchid.ie", href: "https://order.blueorchid.ie" },
    highlights: ["44 paid orders", "~€2,000 in sales", "3 apps in one monorepo"],
    stack: ["React 19", "TypeScript", "PocketBase", "Stripe", "Docker", "GitHub Actions"],
    summary:
      "A full ordering system for a restaurant in Blackrock: customer ordering, a kitchen display and an admin dashboard. Live since August 2026 and taking real card payments.",
    details: [
      {
        heading: "What I built",
        points: [
          "Three React + TypeScript PWAs in a pnpm monorepo: customer ordering, kitchen display and admin dashboard.",
          "Stripe payments and webhooks, transactional email with Resend, delivery zones on Leaflet maps, table reservations, gift vouchers and promotions.",
          "PocketBase backend with SQLite, auth, realtime updates, migrations and server hooks.",
        ],
      },
      {
        heading: "How it runs",
        points: [
          "Self-hosted with Docker, Caddy and Cloudflare Tunnel.",
          "A deploy script only ships code after the GitHub Actions CI run has passed.",
          "Orders grew from 2 in August to 18 in October 2026, from 23 different customers.",
        ],
      },
      {
        heading: "Working with the client",
        points: [
          "Wrote the product spec and compared tech stacks, including Supabase and Next.js on Vercel, then presented the solution to the owner.",
          "I also maintain the restaurant's WordPress site (Elementor Pro, Google Analytics 4).",
        ],
      },
    ],
  },
  {
    slug: "munygo",
    status: "beta",
    statusText: "Live beta since 2025",
    metric: { value: "~60", label: "active users" },
    name: "MUNygo",
    tagline: "Peer-to-peer currency exchange as a Telegram Mini App",
    role: "Founder & sole developer",
    period: "May 2025 – present",
    link: { label: "arzan.ie", href: "https://arzan.ie" },
    highlights: ["~60 beta users", "Real transactions", "~5,000 commits"],
    stack: ["React", "TypeScript", "Node.js", "Hono", "Prisma", "PostgreSQL", "Redis", "Socket.IO"],
    summary:
      "Users post exchange offers, get matched, chat in real time and complete the exchange. In live beta with real money moving between real people.",
    details: [
      {
        heading: "Frontend",
        points: [
          "React + TypeScript with Vite, Tailwind, TanStack Query and Zustand.",
          "Component library documented in Storybook.",
          "Landing site with sitemap, robots.txt, consent-based Google Analytics and funnel event tracking.",
        ],
      },
      {
        heading: "Backend",
        points: [
          "Node.js REST API built with Hono and Zod validation.",
          "Prisma on PostgreSQL, Redis/Bull job queues and Socket.IO for realtime chat and status.",
          "Telegram bot (grammY), SMS one-time codes, JWT login and Sentry monitoring.",
        ],
      },
      {
        heading: "Quality",
        points: [
          "Vitest unit and integration tests plus Playwright end-to-end tests.",
          "GitHub Actions CI on self-hosted runners, with every change going through a pull request and automated review.",
        ],
      },
    ],
  },
  {
    slug: "eaves",
    status: "beta",
    statusText: "Invited beta since September 2026",
    name: "Eaves",
    tagline: "AI language learning from your own conversations",
    role: "Founder & developer",
    period: "Sep 2026 – present",
    link: { label: "eaves.world", href: "https://eaves.world" },
    highlights: ["Invited beta", "Gemini audio analysis", "Spaced repetition"],
    stack: ["TypeScript", "Hono", "Lit", "Three.js", "Gemini API", "Python"],
    summary:
      "A PWA that turns a short recording of a real conversation into a lesson, with exercises, spaced-repetition review and pronunciation feedback.",
    details: [
      {
        heading: "What it does",
        points: [
          "Analyses recorded audio with the Google Gemini API and builds a lesson from it.",
          "Exercises, spaced-repetition review and pronunciation feedback.",
        ],
      },
      {
        heading: "How it's built",
        points: [
          "TypeScript throughout: Hono on Node.js, Lit web components and Three.js.",
          "A separate Python text-to-speech service, with CI on GitHub Actions.",
        ],
      },
    ],
  },
  {
    slug: "sandcastle",
    status: "live",
    statusText: "In use since May 2026",
    metric: { value: "~200", label: "branches merged" },
    name: "Sandcastle",
    tagline: "A team of AI agents that turns GitHub issues into merged code",
    role: "Designed & built",
    period: "May 2026 – present",
    highlights: ["~200 branches merged", "5 agent roles", "4 agents in parallel"],
    stack: ["TypeScript", "Node.js", "Docker", "GitHub API", "Zod", "Claude", "Codex"],
    summary:
      "An unattended pipeline of AI agents that plans, writes, reviews and merges code from GitHub issues. About 200 issue branches were merged into MUNygo through it between May and July 2026.",
    details: [
      {
        heading: "How it works",
        points: [
          "A planner agent reads the open issues, builds a dependency graph and picks the ones that are ready.",
          "Implementer agents work on up to four issues at once, each in its own Docker sandbox and git branch.",
          "A reviewer agent inspects every change and returns structured JSON findings. It never edits code.",
          "Fix-and-review loops run until no critical or high findings remain, then a merger agent lands the branch.",
        ],
      },
      {
        heading: "Keeping agents reliable",
        points: [
          "Cheap models do the first passes, and the pipeline escalates to stronger models only when a fix keeps failing.",
          "Issues are closed by code, not by an agent, and only after git confirms the branch actually landed.",
          "Stuck tasks are parked with a GitHub comment for a human, and Claude or Codex advisors are consulted.",
          "Medium and low findings don't block a merge. They are filed automatically as follow-up issues.",
        ],
      },
      {
        heading: "How it's built",
        points: [
          "About 4,800 lines of TypeScript on top of the open-source @ai-hero/sandcastle library.",
          "A shared engine used across projects, with project-specific prompts and Docker images.",
          "Retries for transient failures, a run journal and a live terminal dashboard.",
        ],
      },
    ],
  },
  {
    slug: "goserver",
    status: "live",
    statusText: "Running since 2020",
    metric: { value: "~25", label: "paying customers" },
    name: "GoServer",
    tagline: "A VPN subscription business I run end to end",
    role: "Founder",
    period: "2020 – present",
    highlights: ["~25 paying customers", "19 Linux servers", "5+ years running"],
    stack: ["PHP 8.4", "MySQL", "nginx", "Go", "Rust", "Kotlin", "Linux"],
    summary:
      "My own VPN service: the servers, the customer-facing Telegram bot, payments, support and everything in between.",
    details: [
      {
        heading: "Product",
        points: [
          "Telegram bot and Mini App for sign-up, payments, renewals and broadcasts (PHP 8.4, MySQL, nginx), tested with PHPUnit and PHPStan.",
          "Now rebuilding the platform in Go (central hub and node agent), with a Rust Windows client and a Kotlin Android client.",
        ],
      },
      {
        heading: "Operations",
        points: [
          "19 production Linux servers across Oracle, AWS, Azure and DigitalOcean.",
          "I handle customer support, incident response and capacity planning myself.",
        ],
      },
    ],
  },
  {
    slug: "toys-in-tales",
    status: "finished",
    statusText: "MVP built in 2025, not launched",
    metric: { value: "~130", label: "commits" },
    name: "Toys In Tales",
    tagline: "AI storybooks where a child's own toy is the hero",
    role: "Founder & sole developer",
    period: "Oct – Nov 2025",
    highlights: ["AI story generation", "Print-on-demand", "GDPR & WCAG 2.1 AA"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "HTMX", "Gemini API", "Stripe"],
    summary:
      "A startup idea for personalised children's storybooks. Parents describe a favourite toy, and the service writes an age-appropriate story about it and prints it as a book.",
    details: [
      {
        heading: "The pipeline",
        points: [
          "Celery background jobs run each order: story, then illustrations, then PDF, then a print order through the Lulu API.",
          "Gemini writes the story as JSON, which is checked for the right structure and page count before it is saved.",
          "Jobs retry with exponential backoff, report progress to the customer and roll back on failure.",
          "Illustration generation was still a placeholder when I stopped work on the MVP.",
        ],
      },
      {
        heading: "The product",
        points: [
          "FastAPI backend on PostgreSQL and Redis, with HTMX, Jinja and Tailwind on the frontend.",
          "Guest ordering by email or a full account, and Stripe payments.",
          "GDPR data export and deletion, automatic data-retention clean-up and WCAG 2.1 AA accessibility. Tested with pytest.",
        ],
      },
      {
        heading: "Testing the idea",
        points: [
          "An earlier prototype added QR codes to printed books so children could play the story as audio, in Persian or English.",
          "Tested the concept with a young child before building the MVP.",
        ],
      },
    ],
  },
  {
    slug: "mafia",
    status: "finished",
    statusText: "Built 2023 to 2025",
    metric: { value: "~250", label: "commits" },
    name: "Mafia",
    tagline: "Online multiplayer party game",
    role: "Personal project",
    period: "Aug 2023 – Jan 2025",
    highlights: ["Realtime multiplayer", "No frontend framework", "~250 commits"],
    stack: ["Python", "Flask", "Socket.IO", "SQLAlchemy", "HTML", "CSS", "JavaScript"],
    summary:
      "Play the party game Mafia online with friends, with an automated game-master bot running the day and night rounds.",
    details: [
      {
        heading: "Features",
        points: [
          "Accounts, game lobbies with chat, email invites, role assignment, anonymous voting, profiles and player stats.",
          "An automated game-master bot that runs each phase of the game.",
        ],
      },
      {
        heading: "How it's built",
        points: [
          "Flask backend with SQLAlchemy, Alembic migrations, Flask-Login sessions, CSRF-protected forms and bcrypt password hashing.",
          "Realtime play over Socket.IO.",
          "Frontend in hand-written HTML, CSS and JavaScript with a service worker, sound and music.",
          "Packaged with Docker and gunicorn, tested with pytest.",
        ],
      },
    ],
  },
];

export const otherWork = [
  {
    name: "jellyfin-telegram-bot",
    text: "an open-source Telegram bot in Go that sends media-server notifications in several languages.",
    href: "https://github.com/amihos/jellyfin-telegram-bot",
  },
  {
    name: "WordPress sites",
    text: "including blueorchid.ie and a blog, with Elementor, Google Analytics 4 and SEO work.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
