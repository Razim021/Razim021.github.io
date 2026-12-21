import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The id of the section being read: the last one whose top is in the upper third of the screen or above it, and at the
    end of the page the last one. Undefined before the first section, and on pages without these sections. */
export function useCurrentSection(selector: string) {
  const pathname = usePathname();
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const sections = [...document.querySelectorAll(selector)];
    const passed = new Set<Element>();
    let atEnd = false;
    const update = () => setCurrent((atEnd ? sections.at(-1) : sections.findLast((s) => passed.has(s)))?.id);

    const tops = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) passed[isIntersecting ? "add" : "delete"](target);
        update();
      },
      { rootMargin: "1000000px 0px -70%" }, // from far above the screen down to its upper third
    );
    const end = new IntersectionObserver(
      ([footer]) => {
        atEnd = footer.isIntersecting;
        update();
      },
      { threshold: 0.5 },
    );
    sections.forEach((section) => tops.observe(section));
    end.observe(document.querySelector("footer")!);
    return () => {
      tops.disconnect();
      end.disconnect();
    };
  }, [selector, pathname]);

  return current;
}
