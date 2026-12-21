"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { canMove, whenPlaced } from "@/lib/motion";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

/** A click on a link within the page glides to its target, and takes the address and the keyboard focus along. */
function glide(e: MouseEvent) {
  const link = (e.target as Element).closest("a");
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // keys open a new tab or window
  if (link.origin !== location.origin || link.pathname !== location.pathname) {
    // Leaving. With a hash, Back would go to that section and not to where the reader was.
    if (location.hash) history.replaceState(null, "", location.pathname);
    return;
  }
  e.preventDefault();
  if (link.href !== location.href) history.pushState(null, "", link.href);

  const target = (link.hash && document.getElementById(link.hash.slice(1))) || document.body;
  const from = scrollY;
  target.scrollIntoView(); // the browser finds the place, with the offsets from the CSS
  if (canMove()) {
    const to = scrollY;
    scrollTo(0, from);
    gsap.to(window, { scrollTo: { y: to, autoKill: true }, duration: 0.9, ease: "power3.inOut", overwrite: true });
  }
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

/** Every direct child of a section fades up once, when it scrolls into view: headings at once, the rest 0.1s later.
    `data-stagger` marks a block whose own children come in one by one instead. */
function reveal() {
  const waiting = gsap.utils
    .toArray<HTMLElement>(":is(main section, [data-stagger]) > :not([data-stagger])")
    .filter((block) => block.getBoundingClientRect().top >= innerHeight);
  if (!waiting.length) return;
  gsap.set(waiting, { animation: "none", opacity: 0, y: 16 });
  ScrollTrigger.batch(waiting, {
    start: "top bottom-=60",
    once: true,
    onEnter: (blocks) => {
      const clearProps = "opacity,transform";
      let row = 0;
      for (const block of blocks) {
        if (block.getBoundingClientRect().bottom < 0) {
          gsap.set(block, { clearProps }); // jumped over
        } else {
          const delay = block.matches("h2") ? 0 : 0.1 + 0.05 * row++;
          gsap.to(block, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay, clearProps });
        }
      }
    },
  });
}

/** Motion that belongs to the page as a whole. Figures and the hero bring their own. */
export function PageMotion() {
  const pathname = usePathname();
  const shown = useRef(pathname);
  const swiped = useRef(false);

  useEffect(() => {
    const goBack = (e: PopStateEvent) => {
      swiped.current = !!e.hasUAVisualTransition && location.pathname !== shown.current;
    };
    const letGo = () => gsap.killTweensOf(window); // GSAP alone only notices quick scrolling
    const listening = new AbortController();
    const { signal } = listening;
    addEventListener("click", glide, { capture: true, signal }); // before the router sees the click
    addEventListener("wheel", letGo, { passive: true, signal });
    addEventListener("touchstart", letGo, { passive: true, signal });
    addEventListener("popstate", goBack, { signal });
    return () => listening.abort();
  }, []);

  // A new page fades in. Not the first one, which has its own start, and not after a swipe, which has already moved.
  // The browser runs this one: its clock starts with the first frame, however long the page took to set up.
  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (!swiped.current && canMove()) {
      document.querySelector("main")!.animate({ opacity: [0, 1] }, { duration: 300, easing: "ease-out" });
    }
    swiped.current = false;
  }, [pathname]);

  useEffect(() => whenPlaced(reveal), [pathname]);

  return null;
}
