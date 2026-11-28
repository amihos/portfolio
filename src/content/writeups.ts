export type Block =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: { title: string; text: string }[] }
  | { kind: "code"; text: string };

export type Writeup = {
  slug: string;
  title: string;
  dek: string;
  project: { name: string; slug: string };
  stack: string;
  link?: { label: string; href: string };
  video?: { src: string; poster: string; caption: string };
  sections: { heading?: string; blocks: Block[] }[];
};

export const writeups: Writeup[] = [
  {
    slug: "checking-ai-written-backend",
    title: "Building a backend with AI, and checking what it writes",
    dek: "One data-integrity fix in a live currency-exchange platform, and the system I use to check AI-written code.",
    project: { name: "MUNygo", slug: "munygo" },
    stack: "TypeScript · Node.js · PostgreSQL",
    link: { label: "arzan.ie", href: "https://arzan.ie" },
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "MUNygo is a peer-to-peer currency-exchange platform. About 60 people use its live beta to make real exchanges. I'm the only developer. Almost all of its ~5,000 commits were written with Claude Code or Codex, and I decided what merged.",
          },
        ],
      },
      {
        heading: "The stack",
        blocks: [
          {
            kind: "p",
            text: "Hono REST API with Zod validation · PostgreSQL through Prisma (about 200 migrations) · Redis + Bull job queues · Socket.IO realtime · JWT/OTP auth · Telegram bot · Docker Compose · GitHub Actions on self-hosted runners.",
          },
        ],
      },
      {
        heading: "A broken-rows story: the points ledger",
        blocks: [
          {
            kind: "p",
            text: "Users earn points for reliable trading and lose them for cancellations. Points are also held as deposits in disputes, so they carry real consequences. Each change is a row in point_transactions, and each user's balance is cached.",
          },
          {
            kind: "p",
            text: "Reviewing the points system, I found three separate code paths writing the ledger. One did a non-atomic read-then-write, only one guarded against a retried request posting twice, and nothing checked that cached balances still matched the ledger. To find any damage, group the rows by user, action type and related entity, and look for groups with more than one row.",
          },
          {
            kind: "ol",
            items: [
              {
                title: "Clean the data.",
                text: "A migration numbers the rows in each group and deletes every row after the first.",
              },
              {
                title: "Make it impossible again.",
                text: "A unique constraint on those three columns makes retries idempotent in the database, not just in the code. Because PostgreSQL treats NULLs as distinct, the code now always sets a related entity on any award that needs idempotency.",
              },
              {
                title: "One writer.",
                text: "All point writes go through one service method that runs inside the caller's database transaction. A periodic reconciliation check asserts that each cached balance equals the sum of the ledger. A mismatch is raised to admins as an incident and is never silently corrected.",
              },
            ],
          },
          {
            kind: "code",
            text: `DELETE FROM "point_transactions"
WHERE "id" IN (
  SELECT "id" FROM (
    SELECT "id", ROW_NUMBER() OVER (
      PARTITION BY "user_points_id", "action_type", "related_entity_id"
      ORDER BY "created_at" ASC
    ) AS rn
    FROM "point_transactions"
    WHERE "related_entity_id" IS NOT NULL
  ) AS dup
  WHERE dup.rn > 1
);

ALTER TABLE "point_transactions"
  ADD CONSTRAINT "point_transactions_ledger_idempotency_key"
  UNIQUE ("user_points_id", "action_type", "related_entity_id");`,
          },
          {
            kind: "p",
            text: "Later I built a repair service for data problems. It refuses to change anything unless a restorable backup exists first. CodeRabbit then found that the first version still read personal data before refusing, so the check now runs before any read.",
          },
        ],
      },
      {
        heading: "How I check what the AI writes",
        blocks: [
          {
            kind: "ol",
            items: [
              {
                title: "Small issues, written down first.",
                text: "Each change starts as a GitHub issue with acceptance criteria. Bigger decisions get an architecture decision record (44 so far).",
              },
              {
                title: "Tests the change must pass.",
                text: "Vitest unit and integration tests, Playwright end-to-end tests, and property-based tests for the parts with many edge cases, such as trade timing and who pays first.",
              },
              {
                title: "Ratchets in CI.",
                text: "Counts of things I want less of may go down but never up. For example, I cut untyped any uses from 751 to 353, and CI won't let the count rise.",
              },
              {
                title: "Two reviewers before me.",
                text: "An AI reviewer and CodeRabbit comment on pull requests, and then I read the diff.",
              },
              {
                title: "Sandcastle, for running this at scale.",
                text: "A planner orders the issues by dependency, up to four implementer agents work in parallel in Docker sandboxes, and a reviewer agent returns structured findings that send work back until nothing serious remains. Code, not an agent, closes an issue, and only after git confirms the merge. Stuck work comes to me with a comment. About 200 issue branches have been merged into MUNygo this way.",
              },
            ],
          },
          {
            kind: "p",
            text: "The rule behind all of it: AI can propose and write, but the database constraint, the test and the CI gate decide.",
          },
        ],
      },
    ],
  },
  {
    slug: "blue-orchid-ordering",
    title: "Blue Orchid: a restaurant's own ordering system, built with AI",
    dek: "Three apps for a restaurant in Blackrock, Dublin: customer ordering, a kitchen display and an admin dashboard. Live and taking card payments.",
    project: { name: "Blue Orchid", slug: "blue-orchid" },
    stack: "React 19 · TypeScript · PocketBase · Stripe",
    link: { label: "order.blueorchid.ie", href: "https://order.blueorchid.ie" },
    video: {
      src: "/media/blue-orchid-demo.mp4",
      poster: "/media/blue-orchid-demo.jpg",
      caption: "A 75-second walkthrough of the customer app, kitchen display and admin dashboard, recorded with demo data.",
    },
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "Blue Orchid is a restaurant in Blackrock, Dublin. In 2026 I built it an ordering system so it no longer depends on third-party platforms. I built and run all of it, working with the owner, and wrote most of the code with Claude Code and Codex.",
          },
        ],
      },
      {
        heading: "What it is",
        blocks: [
          {
            kind: "ul",
            items: [
              "Customer app: menu with modifiers, pickup or delivery inside zones drawn on a map, Stripe checkout, gift vouchers and table reservations.",
              "Kitchen display: new orders appear in real time on a kitchen screen, with an alarm that keeps sounding until staff accept the order with a ready time. If nobody does, the admin gets an email.",
              "Admin dashboard: the owner manages 108 menu items, vouchers, promotions and marketing emails, and can reject an order with a reason the customer sees and a refund.",
            ],
          },
        ],
      },
      {
        heading: "Results so far",
        blocks: [
          {
            kind: "p",
            text: "Live since 27 August 2026: 44 paid orders, about €2,000 in sales and 23 customers, with an average order of about €46. There were 2 orders in August, 18 in October and 17 in November up to the 25th.",
          },
        ],
      },
      {
        heading: "Front-end work",
        blocks: [
          {
            kind: "ul",
            items: [
              "React 19 + TypeScript, Vite, Tailwind and shadcn/ui in a pnpm monorepo with shared ui and logic packages, plus TanStack Query, Zustand, Zod and i18next.",
              "Accessibility: a colour-contrast audit across all three apps, with a CI check that fails the build on bad colour pairings.",
              "Performance: fixed a re-render storm in the kitchen display, barrel exports that stopped tree-shaking, and request waterfalls in the dashboard.",
            ],
          },
        ],
      },
      {
        heading: "The parts that keep it honest",
        blocks: [
          {
            kind: "ul",
            items: [
              "Payments: Stripe webhooks are safe to retry. A unique payment-intent index stops duplicate orders, refunds carry idempotency keys, and refund state is read back from Stripe instead of trusting each event.",
              "Releases: Vitest and Playwright tests run in GitHub Actions. The deploy script (Docker, Caddy and Cloudflare Tunnel on a Linux server) refuses to run unless CI has passed.",
              "Checking the AI: pull requests get an automated code review, then mine. Bugs found the hard way go into a gotchas file that the AI reads before it changes that area. For example, a voucher email stopped retrying a day early because of a date-format mismatch in the database.",
            ],
          },
        ],
      },
    ],
  },
];

export function getWriteup(slug: string) {
  return writeups.find((w) => w.slug === slug);
}
