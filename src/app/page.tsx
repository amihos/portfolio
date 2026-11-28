import Link from "next/link";
import { otherWork } from "@/content/projects";
import { profile, experience, skills } from "@/content/profile";
import { ContactForm } from "@/components/ContactForm";
import { StatusBoard } from "@/components/StatusBoard";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      <section id="work" className="scroll-mt-6 pt-14 pb-16 sm:pt-20">
        <h1 className="max-w-[16ch] font-display text-5xl leading-[1.02] font-bold tracking-[-0.02em] sm:text-7xl">
          I build web products and keep them running.
        </h1>
        <p className="mt-6 max-w-[60ch] font-serif text-lg leading-[1.7] text-ink-soft">
          I&apos;m a full-stack developer near Dublin. Everything below is something I designed and built,
          and most of it I still operate, with real people using it. Open any row for the details.
        </p>
        <div className="mt-12"><StatusBoard /></div>
        <ul className="mt-8 grid gap-2 font-serif text-[0.95rem] text-ink-soft">
          {otherWork.map((o) => (
            <li key={o.name}>
              Also:{" "}
              {o.href ? (
                <a href={o.href} className="text-link underline underline-offset-2">{o.name}</a>
              ) : (
                <span className="text-ink">{o.name}</span>
              )}
              , {o.text}
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="grid scroll-mt-6 gap-12 border-t border-rule py-16 md:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="font-display text-3xl font-bold">About me</h2>
          {profile.about.map((para) => (
            <p key={para} className="mt-4 max-w-[62ch] font-serif text-[1.05rem] leading-[1.75]">{para}</p>
          ))}
          <h3 className="mt-12 font-display text-xl font-semibold">Work history</h3>
          <ol className="mt-5 grid gap-6">
            {experience.map((e) => (
              <li key={e.role} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
                <span className="figures font-display text-ink-soft">{e.period}</span>
                <div>
                  <p className="font-display font-semibold">{e.role}, {e.org}</p>
                  <p className="font-serif text-[0.95rem] leading-relaxed text-ink-soft">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold">Tools I use</h2>
          <dl className="mt-5 grid gap-4">
            {skills.map((s) => (
              <div key={s.group} className="border-t border-rule pt-3">
                <dt className="font-display font-semibold">{s.group}</dt>
                <dd className="mt-1 font-serif text-[0.95rem] leading-relaxed text-ink-soft">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="scroll-mt-6 border-t border-rule py-16 pb-24">
        <h2 className="font-display text-3xl font-bold">Send me a message</h2>
        <p className="mt-3 max-w-[60ch] font-serif text-[1.05rem] leading-[1.7] text-ink-soft">
          Hiring, a project, or a question about something here. I reply by email, usually within a day.
          You can also find me on <Link href={profile.github} className="text-link underline underline-offset-2">GitHub</Link>.
        </p>
        <div className="mt-8 max-w-2xl"><ContactForm /></div>
      </section>
    </div>
  );
}
