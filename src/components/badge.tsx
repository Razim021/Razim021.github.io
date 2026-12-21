export function Badge({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-frame border border-hairline-strong px-2 py-1 align-middle font-mono text-label uppercase">
      {children}
    </span>
  );
}
