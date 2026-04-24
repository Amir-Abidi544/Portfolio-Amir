import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16">
          <div className="flex flex-col gap-3">
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              {title}
            </h2>
          </div>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </section>
  );
}

