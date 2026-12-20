/** Drawn, because the web fonts have no right arrow and each system would substitute its own. */
export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 9" width="20" height="9" aria-hidden="true" className={`inline-block ${back ? "mr-2 -scale-x-100" : "ml-2"}`}>
      <path d="M0 4.5h19M15 .5l4 4-4 4" fill="none" stroke="currentColor" />
    </svg>
  );
}
