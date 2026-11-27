import Link from "next/link";
import { projects } from "@/content/projects";
import { StatusLight } from "./StatusLight";

export function StatusBoard() {
  return (
    <div className="border-y-2 border-ink">
      <p className="flex justify-between border-b border-rule py-2 text-sm text-ink-soft">
        <span>What I run</span>
        <span>Figures as of November 2026</span>
      </p>
      <ul>
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-rule last:border-b-0">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-1 py-4 sm:grid-cols-[auto_11rem_1fr_9rem]"
            >
              <span className="self-center"><StatusLight status={p.status} index={i} /></span>
              <span className="font-display text-xl font-semibold group-hover:text-link">{p.name}</span>
              <span className="col-start-2 font-serif text-[0.95rem] text-ink-soft sm:col-start-3 sm:row-start-1">
                {p.tagline}
                <span className="block text-sm">{p.statusText}</span>
              </span>
              <span className="figures col-start-3 row-start-1 text-right font-display sm:col-start-4">
                {p.metric ? (
                  <>
                    <span className="block text-3xl font-bold leading-none">{p.metric.value}</span>
                    <span className="text-sm text-ink-soft">{p.metric.label}</span>
                  </>
                ) : (
                  <span className="text-sm text-ink-soft">No public figures yet</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
