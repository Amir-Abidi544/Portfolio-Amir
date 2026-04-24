import { Tag } from "./Tag";
import type { Project } from "@/lib/portfolio-data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-zinc-950">
      <div className="flex flex-col gap-2">
        <h3 className="text-pretty text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          {project.title}
        </h3>
        {project.subtitle ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            {project.subtitle}
          </p>
        ) : null}
      </div>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
        {project.description.slice(0, 3).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {project.links && project.links.length ? (
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-700 dark:text-zinc-50 dark:decoration-white/20 dark:hover:text-zinc-200"
            >
              {l.label}
            </a>
          ))}
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 10).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}

