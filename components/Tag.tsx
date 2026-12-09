export function Tag({ children }: { children: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono-accent font-medium uppercase tracking-[0.2em] text-[var(--muted)] border border-[var(--panel-border)] bg-transparent"
    >
      <span className="w-1 h-1 bg-[var(--accent)]" />
      {children}
    </span>
  );
}
