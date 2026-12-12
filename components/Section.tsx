import type { ReactNode } from "react";

export function Section({
  id,
  index,
  title,
  intro,
  children,
}: {
  id: string;
  index: number;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-hairline">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[200px_1fr] lg:gap-12">
          <header className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs text-muted tabular-nums">
              {String(index).padStart(2, "0")}
            </p>
            <h2 className="mt-2 text-[28px] leading-tight font-medium tracking-[-0.01em] text-foreground">
              {title}
            </h2>
            {intro ? (
              <p className="mt-2 text-sm leading-5 text-secondary">{intro}</p>
            ) : null}
          </header>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}
