import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { Tags } from "@/components/Tags";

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

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <Link href="/#projects" className="text-sm text-zinc-500 hover:text-teal-700">← All projects</Link>
      <p className="mt-8 font-mono text-sm text-teal-700 dark:text-teal-400">{p.role} · {p.period}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">{p.name}</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{p.tagline}</p>
      {p.link && (
        <a href={p.link.href} className="mt-3 inline-block font-medium text-teal-700 underline-offset-4 hover:underline dark:text-teal-400">
          {p.link.label} ↗
        </a>
      )}
      <p className="mt-8 text-lg leading-relaxed">{p.summary}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {p.highlights.map((h) => (
          <li key={h} className="rounded-xl border border-zinc-200 bg-white p-4 text-center font-medium dark:border-zinc-800 dark:bg-zinc-900">
            {h}
          </li>
        ))}
      </ul>
      {p.details.map((d) => (
        <section key={d.heading} className="mt-10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">{d.heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-teal-600">
            {d.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold text-zinc-900 dark:text-white">Stack</h2>
        <Tags items={p.stack} />
      </section>
    </article>
  );
}
