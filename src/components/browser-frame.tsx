import type { ReactNode } from "react";

/** A plain window: the address, one optional control, and the page. */
export function BrowserFrame({ address, control, children }: { address: string; control?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="flex justify-between border-b border-hairline px-4 py-2 font-mono text-label tracking-normal text-secondary">
        {address}
        {control}
      </div>
      {children}
    </>
  );
}
