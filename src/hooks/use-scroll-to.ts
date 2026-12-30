"use client";

import { useCallback } from "react";
import { useLenis } from "lenis/react";

/** Space kept clear at the top of the screen for the header that stays there. */
const HEADER_CLEARANCE = 96;

type ScrollToOptions = {
  /** Where the element should end up: at the top of the screen, or in its middle. */
  where?: "top" | "center";
  /** Jump there at once instead of gliding (for a page that has only just opened). */
  immediate?: boolean;
};

/**
 * Gives a function that scrolls an element into view, clear of the header: to the top of the
 * screen, or to its middle (for a form field that needs attention). It goes through smooth
 * scrolling when that is running, and jumps there when it is not (reduced motion).
 */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (element: HTMLElement, { where = "top", immediate = false }: ScrollToOptions = {}) => {
      const box = element.getBoundingClientRect();
      const clear =
        where === "center" ? Math.max(HEADER_CLEARANCE, (window.innerHeight - box.height) / 2) : HEADER_CLEARANCE;
      const top = Math.max(0, window.scrollY + box.top - clear);

      if (!lenis) {
        window.scrollTo({ top, behavior: immediate ? "instant" : "auto" });
        return;
      }
      // Right after a page change, or a jump it did not make itself, smooth scrolling may still
      // hold the old page's height and position. Bring it up to date before asking it to move.
      lenis.resize();
      lenis.scrollTo(top, { immediate });
    },
    [lenis],
  );
}
