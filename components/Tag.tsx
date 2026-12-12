export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex h-6 items-center rounded-[6px] border border-hairline bg-raised px-2 font-mono text-xs text-secondary">
      {children}
    </span>
  );
}
