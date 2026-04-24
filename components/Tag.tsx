export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-200">
      {children}
    </span>
  );
}

