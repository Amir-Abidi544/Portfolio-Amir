import { Tag } from "./Tag";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <article className="index-row group border-t border-[var(--panel-border)] py-8 first:border-t-0 first:pt-2">
      <div className="grid gap-6 lg:grid-cols-[4.5rem_1fr_12rem] lg:gap-8">
        <div className="flex lg:flex-col items-baseline lg:items-start gap-3">
          <span className="font-mono-accent text-sm font-medium text-[var(--muted)] tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="hidden lg:block h-px flex-1 w-full bg-[var(--panel-border)]/70" aria-hidden />
        </div>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="font-display text-balance text-2xl font-extrabold tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
              {project.title}
            </h3>
            {project.links?.[0] ? (
              <a
                href={project.links[0].href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
                className="inline-flex items-center gap-1 font-mono-accent text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                {project.links[0].label}
                <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            ) : null}
          </div>
          {project.subtitle ? (
            <p className="mt-1 font-mono-accent text-[11px] uppercase tracking-[0.25em] text-[var(--muted)]">
              {project.subtitle}
            </p>
          ) : null}

          <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-7 text-[var(--muted)]">
            {project.description.map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {project.highlights?.length ? (
            <div className="mt-5">
              <p className="font-mono-accent text-[10px] font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
                Highlights
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-xs leading-5 text-[var(--foreground)]/80"
                  >
                    <span className="w-1 h-1 bg-[var(--accent)]" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.links && project.links.length > 1 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.links.slice(1).map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--panel-border)] px-3 py-1.5 font-mono-accent text-[10px] font-medium uppercase tracking-[0.2em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {l.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:text-right">
          <p className="font-mono-accent text-[10px] font-medium uppercase tracking-[0.25em] text-[var(--muted)]">
            Stack
          </p>
          <div className="mt-3 flex flex-wrap gap-2 lg:justify-end">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
