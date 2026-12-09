"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
  delay = 0,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const delayMs = delay * 100;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-24 relative mb-20`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20">
          <div className="flex items-baseline gap-3 sm:flex-col sm:items-start">
            {eyebrow ? (
              <p className="font-mono-accent text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--muted)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl uppercase">
              {title}
            </h2>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
