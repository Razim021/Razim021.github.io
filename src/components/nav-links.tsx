"use client";

import Link from "next/link";
import { useCurrentSection } from "@/lib/use-current-section";

type Props = { links: readonly { label: string; href: string }[] };

const style = "slide-line inline-block py-1";

/** The links in the top bar. On the home page, the one for the section being read is underlined. */
export function NavLinks({ links }: Props) {
  const inPage = links.filter(({ href }) => href.startsWith("/#"));
  const current = useCurrentSection(inPage.map(({ href }) => href.slice(1)).join());
  return (
    <ul className="flex gap-x-4 font-mono text-label tracking-normal sm:gap-x-6 sm:text-small">
      {links.map(({ label, href }) => (
        <li key={label}>
          {href.startsWith("/#") ? (
            <Link href={href} aria-current={href === `/#${current}` ? "location" : undefined} className={style}>
              {label}
            </Link>
          ) : (
            <a href={href} className={style}>
              {label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
