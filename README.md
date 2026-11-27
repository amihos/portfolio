# husotech.es: portfolio

Personal portfolio of Hossein Amirkhalili, full-stack developer.

**Stack:** Next.js 16 (App Router, Server Actions, Cache Components), React 19, TypeScript, Tailwind CSS 4, Supabase (Postgres + row-level security), deployed on Vercel.

## What's here
- `src/content/`: all site copy and project data, typed.
- `src/app/page.tsx`: home page (projects, about, skills, contact).
- `src/app/projects/[slug]/`: a statically generated page per project.
- `src/app/actions.ts`: contact form Server Action. Validates input with Zod, filters bots with a honeypot field, and stores the message in Supabase.
- `supabase/migrations/`: database schema. Row-level security lets visitors insert a message but never read one.
- `sitemap.ts`, `robots.ts`, Open Graph metadata for SEO.

## Run locally
```bash
cp .env.example .env.local   # add your Supabase URL and anon key
npm install
npm run dev
```
Without Supabase settings the site still runs; the contact form explains it isn't connected.
