"use client";

import { useEffect, useState } from "react";
import { Email } from "./email";

type Props = { email: string; copy: string; copied: string };

export function CopyEmail({ email, copy, copied }: Props) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(timer);
  }, [done]);

  async function onClick() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
    } catch {
      // The browser blocked the clipboard, so open the mail app instead.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button type="button" onClick={onClick} className="text-left">
        {/* Smaller only where half the address would not fit the column: narrow phones with enlarged text. */}
        <span className="slide-line inline-block text-[min(1em,13cqi)] text-cobalt">
          <Email address={email} />
        </span>
        <span className="block font-mono text-label tracking-normal text-secondary">{done ? copied : copy}</span>
      </button>
      <span role="status" className="sr-only">
        {done && copied}
      </span>
    </>
  );
}
