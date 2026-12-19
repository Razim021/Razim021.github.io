/** Drawn, because the web fonts have no right arrow and each system would substitute its own. */
export function Arrow() {
  return (
    <svg viewBox="0 0 20 9" width="20" height="9" aria-hidden="true" className="ml-2 inline-block">
      <path d="M0 4.5h19M15 .5l4 4-4 4" fill="none" stroke="currentColor" />
    </svg>
  );
}
