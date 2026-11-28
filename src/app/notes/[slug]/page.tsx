import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWriteup, writeups, type Block } from "@/content/writeups";

export function generateStaticParams() {
  return writeups.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWriteup(slug);
  if (!w) return {};
  return { title: w.title, description: w.dek, alternates: { canonical: `/notes/${w.slug}` } };
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return <p className="mt-4 font-serif text-[1.05rem] leading-[1.75]">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-4 grid gap-3 font-serif text-[1.05rem] leading-[1.75]">
          {block.items.map((it) => (
            <li key={it} className="border-l-2 border-rule pl-4">{it}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 grid list-decimal gap-3 pl-6 font-serif text-[1.05rem] leading-[1.75]">
          {block.items.map((it) => (
            <li key={it.title}>
              <strong className="font-display font-semibold">{it.title}</strong> {it.text}
            </li>
          ))}
        </ol>
      );
    case "code":
      return (
        <pre className="mt-5 overflow-x-auto rounded border border-rule p-4 text-[0.85rem] leading-relaxed">
          <code>{block.text}</code>
        </pre>
      );
  }
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const w = getWriteup(slug);
  if (!w) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pt-10 pb-24">
      <Link href={`/projects/${w.project.slug}`} className="text-[0.95rem] text-link underline underline-offset-2">
        About {w.project.name}
      </Link>
      <header className="mt-10 border-b-2 border-ink pb-8">
        <p className="text-ink-soft">
          {w.stack}
          {w.link && (
            <>
              {" · "}
              <a href={w.link.href} className="text-link underline underline-offset-2">{w.link.label}</a>
            </>
          )}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] sm:text-5xl">{w.title}</h1>
        <p className="mt-4 font-serif text-xl leading-snug text-ink-soft">{w.dek}</p>
      </header>
      {w.video && (
        <figure className="mt-10">
          <video controls preload="metadata" playsInline poster={w.video.poster} className="w-full rounded border border-rule">
            <source src={w.video.src} type="video/mp4" />
          </video>
          <figcaption className="mt-2 text-sm text-ink-soft">{w.video.caption}</figcaption>
        </figure>
      )}
      {w.sections.map((s, i) => (
        <section key={s.heading ?? i} className="mt-10">
          {s.heading && <h2 className="font-display text-2xl font-bold">{s.heading}</h2>}
          {s.blocks.map((b, j) => <BlockView key={j} block={b} />)}
        </section>
      ))}
      <p className="mt-12 border-t border-rule pt-6 font-serif text-ink-soft">
        The repositories are private. I&apos;m happy to open them and walk through any of this in an interview.
      </p>
    </article>
  );
}
