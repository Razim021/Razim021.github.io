import type { ReactNode } from "react";

/** In the right margin from lg. On narrower screens it sits in the text with a rule beside it. */
export function Sidenote({ children }: { children: ReactNode }) {
  return (
    <aside className="mt-4 border-l border-hairline-strong pl-4 text-balance text-note text-secondary lg:col-start-3 lg:mt-0 lg:border-0 lg:pl-8">
      {children}
    </aside>
  );
}
