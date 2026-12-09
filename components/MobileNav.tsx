"use client";

import { useEffect, useId, useState } from "react";

const items = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const dialogId = useId();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center border border-[var(--panel-border)] bg-transparent text-[var(--foreground)] hover:border-[var(--accent)]"
      >
        <span className="sr-only">Open menu</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          id={dialogId}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60]"
        >
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpen(false)}
          />

          <div className="absolute left-0 right-0 top-3 mx-3 overflow-hidden border border-[var(--panel-border)] bg-[var(--background)]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--panel-border)]">
              <p className="font-mono-accent text-sm font-semibold uppercase tracking-[0.2em] text-[var(--foreground)]">
                Menu
              </p>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--panel-border)] bg-transparent text-[var(--foreground)] hover:border-[var(--accent)]"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">Close</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                  <path
                    d="M6 6l12 12M18 6 6 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <div className="px-2 pb-2">
              {items.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  className="block border-b border-[var(--panel-border)]/60 px-3 py-3 font-display text-lg font-semibold uppercase tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--accent)] last:border-b-0"
                  onClick={() => setOpen(false)}
                >
                  {it.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

