import Link from "next/link";
import { site } from "@/content/site";

const link = "slide-line inline-block py-1";

export function TopBar() {
  return (
    <header className="wide flex flex-col gap-1 pt-4 sm:flex-row sm:items-baseline sm:justify-between sm:pt-6">
      <Link href="/" className="slide-line self-start font-serif text-body">
        {site.name}
      </Link>
      <nav aria-label={site.ui.nav}>
        <ul className="flex gap-x-4 font-mono text-label tracking-normal sm:gap-x-6 sm:text-caption">
          {site.nav.map(({ label, href }) => (
            <li key={label}>
              {href.startsWith("/#") ? (
                <Link href={href} className={link}>
                  {label}
                </Link>
              ) : (
                <a href={href} className={link}>
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
