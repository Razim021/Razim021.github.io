import { site } from "@/content/site";
import { NavLinks } from "./nav-links";
import { Wordmark } from "./wordmark";

/** From sm it stays at the top while scrolling, with a hairline under it once the name shows. */
export function TopBar() {
  return (
    <header className="wide z-10 flex flex-col gap-1 bg-paper pt-4 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-hairline after:opacity-0 after:transition-opacity after:duration-250 motion-reduce:after:transition-none sm:sticky sm:-top-3 sm:flex-row sm:items-baseline sm:justify-between sm:pt-6 sm:pb-3 sm:has-data-shown:after:opacity-100">
      <Wordmark name={site.name} />
      <nav aria-label={site.ui.nav} className="sm:ml-auto">
        <NavLinks links={site.nav} />
      </nav>
    </header>
  );
}
