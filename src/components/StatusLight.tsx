import type { Project } from "@/content/projects";

const styles: Record<Project["status"], string> = {
  live: "bg-signal shadow-[0_0_0_4px_rgb(30_142_78/0.15)]",
  beta: "bg-amber shadow-[0_0_0_4px_rgb(183_121_31/0.15)]",
  finished: "bg-transparent ring-1 ring-inset ring-ink-soft",
};

export function StatusLight({ status, index = 0 }: { status: Project["status"]; index?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--i": index } as React.CSSProperties}
      className={`status-light inline-block size-2.5 shrink-0 rounded-full ${styles[status]}`}
    />
  );
}
