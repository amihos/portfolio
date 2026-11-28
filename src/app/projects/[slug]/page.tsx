import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { StatusLight } from "@/components/StatusLight";
import { writeups } from "@/content/writeups";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const notes = writeups.filter((w) => w.project.slug === p.slug);

  return (
    <article className="mx-auto max-w-5xl px-5 pt-10 pb-24">
      <Link href="/#work" className="text-[0.95rem] text-link underline underline-offset-2">Back to all work</Link>
      <header className="mt-10 grid gap-8 border-b-2 border-ink pb-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="flex items-center gap-2.5 text-ink-soft">
            <StatusLight status={p.status} />
            {p.statusText}
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.02em] sm:text-6xl">{p.name}</h1>
          <p className="mt-3 max-w-[48ch] font-serif text-xl leading-snug text-ink-soft">{p.tagline}</p>
        </div>
        <dl className="figures grid grid-cols-3 gap-6 font-display md:text-right">
          {p.highlights.map((h) => {
            const [num, ...rest] = h.split(" ");
            const isFigure = /\d/.test(num);
            return (
              <div key={h}>
                <dt className="sr-only">{h}</dt>
                <dd>
                  {isFigure ? (
                    <><span className="block text-3xl font-bold leading-none">{num}</span><span className="text-sm text-ink-soft">{rest.join(" ")}</span></>
                  ) : (
                    <span className="text-sm font-semibold">{h}</span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </header>

      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_14rem]">
        <div className="max-w-[64ch]">
          <p className="font-serif text-xl leading-[1.65]">{p.summary}</p>
          {p.details.map((d) => (
            <section key={d.heading} className="mt-10">
              <h2 className="font-display text-2xl font-bold">{d.heading}</h2>
              <ul className="mt-3 grid gap-3 font-serif text-[1.05rem] leading-[1.75]">
                {d.points.map((pt) => (
                  <li key={pt} className="border-l-2 border-rule pl-4">{pt}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <aside className="grid content-start gap-6 font-display">
          {notes.length > 0 && (
            <div>
              <h2 className="font-semibold">Case study</h2>
              {notes.map((n) => (
                <Link key={n.slug} href={`/notes/${n.slug}`} className="block font-serif text-link underline underline-offset-2">{n.title}</Link>
              ))}
            </div>
          )}
          <div>
            <h2 className="font-semibold">My role</h2>
            <p className="font-serif text-ink-soft">{p.role}, {p.period.replace("–", "to")}</p>
          </div>
          {p.link && (
            <div>
              <h2 className="font-semibold">See it live</h2>
              <a href={p.link.href} className="font-serif text-link underline underline-offset-2">{p.link.label}</a>
            </div>
          )}
          <div>
            <h2 className="font-semibold">Built with</h2>
            <ul className="mt-1 font-serif text-ink-soft">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
