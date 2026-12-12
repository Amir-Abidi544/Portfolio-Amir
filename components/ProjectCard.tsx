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
  const live = project.links?.find((l) => l.label === "Live");

  return (
    <article className="grid gap-4 border-t border-hairline py-8 first:border-t-0 first:pt-0 md:grid-cols-[40px_1fr] md:gap-6">
      <p className="font-mono text-xs leading-7 text-muted tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </p>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h3 className="text-xl leading-7 font-medium text-foreground">
            {project.title}
          </h3>
          {live ? (
            <a
              href={live.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs text-secondary transition-colors duration-150 hover:text-foreground"
            >
              <span className="live-dot" aria-hidden />
              {live.href.replace(/^https?:\/\//, "")}
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted transition-colors duration-150 group-hover:text-foreground"
                strokeWidth={1.5}
                aria-hidden
              />
            </a>
          ) : null}
        </div>

        {project.subtitle ? (
          <p className="mt-1 text-sm leading-5 text-muted">{project.subtitle}</p>
        ) : null}

        <ul className="mt-4 max-w-2xl space-y-2 text-[15px] leading-6 text-secondary">
          {project.description.map((line) => (
            <li key={line} className="flex gap-3">
              <span className="mt-[11px] h-px w-3 shrink-0 bg-hairline-strong" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        {project.highlights?.length ? (
          <ul className="mt-4 max-w-2xl space-y-1 border-l border-hairline pl-6 text-sm leading-6 text-secondary">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
