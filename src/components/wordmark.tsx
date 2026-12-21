"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The name in the top bar. On the home page it stays out until the big title has scrolled away. */
export function Wordmark({ name }: { name: string }) {
  const home = usePathname() === "/";
  const [titleGone, setTitleGone] = useState(false);
  const shown = !home || titleGone;

  useEffect(() => {
    if (!home) return;
    const observer = new IntersectionObserver(([title]) => setTitleGone(!title.isIntersecting));
    observer.observe(document.querySelector("h1")!);
    return () => observer.disconnect();
  }, [home]);

  return (
    <Link
      href="/"
      inert={!shown}
      data-shown={shown || undefined}
      // Phones have no room for it beside the links, and there the bar scrolls away with the title.
      className={`slide-line font-serif max-sm:self-start text-body opacity-0 transition-opacity duration-250 data-shown:opacity-100 motion-reduce:transition-none ${home ? "max-sm:hidden" : ""}`}
    >
      {name}
    </Link>
  );
}
