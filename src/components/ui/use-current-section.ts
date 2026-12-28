"use client";

import { useEffect, useState } from "react";

/**
 * The id of the section being read: the last one whose heading has passed the upper third of
 * the screen. Undefined above the first section.
 */
export function useCurrentSection(sections: { id: string }[]) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const update = () => {
      // Links to a section leave its heading just below the header, also on low screens.
      const line = Math.max(window.innerHeight / 3, 220);
      let found: { id: string; top: number } | undefined;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top === undefined || top > line) continue;
        // Of two sections side by side, the first counts unless the visitor chose the other one.
        const isLower = !found || top > found.top + 1;
        const isChosen = found && top > found.top - 1 && location.hash === `#${id}`;
        if (isLower || isChosen) found = { id, top };
      }
      setCurrent(found?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return current;
}
