import Link from "next/link";
import { projects, otherWork } from "@/content/projects";
import { profile, experience, skills } from "@/content/profile";
import { ContactForm } from "@/components/ContactForm";
import { Tags } from "@/components/Tags";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      <section className="py-20 sm:py-28">
        <p className="font-mono text-sm text-teal-700 dark:text-teal-400">{profile.title} · {profile.location}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#projects" className="rounded-lg bg-teal-700 px-5 py-2.5 font-medium text-white hover:bg-teal-800">
            See my work
          </Link>
          <Link
            href="#contact"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 font-medium hover:border-teal-700 dark:border-zinc-700"
          >
            Get in touch
          </Link>
          <a href={profile.github} className="px-2 py-2.5 font-medium underline-offset-4 hover:underline">
            GitHub ↗
          </a>
        </div>
      </section>

      <section id="projects" className="scroll-mt-20 py-12">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">Projects</h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">Products I designed, built and run myself.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-600 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <p className="font-mono text-xs text-zinc-500">{p.period}</p>
                  <h3 className="mt-1 text-xl font-semibold text-zinc-900 group-hover:text-teal-700 dark:text-white">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">{p.tagline}</p>
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-teal-800 dark:text-teal-300">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="mt-auto"><Tags items={p.stack} /></div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          {otherWork.map((o) => (
            <p key={o.name} className="text-sm">
              <span className="font-semibold">
                {o.href ? <a href={o.href} className="underline hover:text-teal-700">{o.name}</a> : o.name}
              </span>
              : {o.text}
            </p>
          ))}
        </div>
      </section>

      <section id="about" className="grid scroll-mt-20 gap-10 py-12 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">About</h2>
          {profile.about.map((para) => <p key={para} className="mt-4 leading-relaxed">{para}</p>)}
          <h3 className="mt-10 font-semibold text-zinc-900 dark:text-white">Experience</h3>
          <ol className="mt-4 grid gap-5 border-l border-zinc-300 pl-5 dark:border-zinc-700">
            {experience.map((e) => (
              <li key={e.role}>
                <p className="font-mono text-xs text-zinc-500">{e.period}</p>
                <p className="font-medium">{e.role} · {e.org}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">Skills</h2>
          <dl className="mt-4 grid gap-5">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="mb-2 text-sm font-medium">{s.group}</dt>
                <dd><Tags items={s.items} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-12 pb-24">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">Contact</h2>
        <p className="mt-2 max-w-xl text-zinc-600 dark:text-zinc-400">
          Hiring, a project idea, or just a question? Send me a message and I&apos;ll reply by email.
        </p>
        <div className="mt-6 max-w-2xl"><ContactForm /></div>
      </section>
    </div>
  );
}
