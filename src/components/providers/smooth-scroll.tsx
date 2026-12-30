"use client";

import type { ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/*
 * Smooth scrolling for the whole site, with the same library and the same settings as the
 * Nyashii Leather store, so the two sites feel alike. Lenis runs its own frame loop (autoRaf)
 * and eases the page towards where the mouse wheel is heading. Touch screens keep their own
 * native scrolling, and visitors who ask their device for reduced motion get plain scrolling
 * (Lenis's default).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        // Smoothing as a per-frame catch-up rather than a fixed duration: it follows the wheel
        // closely, so the page feels responsive rather than floaty.
        lerp: 0.12,
        // <a href="#id"> links (the header's section links, "skip to content") scroll through Lenis.
        anchors: true,
        // Boxes that scroll on their own (the phone menu) keep their native scrolling; the page
        // only moves once they have reached their end.
        allowNestedScroll: true,
        // A click on a link stops any scroll still in motion, so the next page opens at rest.
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
