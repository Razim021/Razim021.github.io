"use client";

import { useEffect, useState } from "react";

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

  const at = email.indexOf("@");
  return (
    <>
      <button type="button" onClick={onClick} className="text-left">
        <span className="slide-line inline-block text-cobalt">
          {email.slice(0, at)}
          <wbr />
          {email.slice(at)}
        </span>
        <span className="block font-mono text-label tracking-normal text-secondary">{done ? copied : copy}</span>
      </button>
      <span role="status" className="sr-only">
        {done && copied}
      </span>
    </>
  );
}
