"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Moves what is inside it with the scroll, the way the video on the Belle Visuals site moves: it
 * fades in small and low, is at its full size in the middle of the screen, and shrinks and lifts
 * away as the page moves on. Scrolling back plays the same movement backwards.
 *
 * The movement is the `film-scroll` animation in globals.css, driven by the browser itself. For
 * browsers that cannot do that yet, this code tells the same animation how far along it should be
 * (`--film-progress`, 0 as the block enters the screen to 1 as it leaves). In the others it only
 * asks for two more frames after a scroll: Safari can otherwise stop one step short.
 *
 * With `phoneOnly` it stands still from 768px up.
 */
export default function ScrollFilm({ phoneOnly = false, children }: { phoneOnly?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const driven = CSS.supports("animation-timeline: view()");

    let frame = 0;
    const update = () => {
      frame = 0;
      if (driven) {
        frame = requestAnimationFrame(() => (frame = 0));
        return;
      }
      const { top, height } = el.getBoundingClientRect();
      const progress = (window.innerHeight - top) / (window.innerHeight + height);
      el.style.setProperty("--film-progress", String(Math.min(1, Math.max(0, progress))));
    };
    const ask = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div ref={ref} className="film-track">
      <div className={`film-mover ${phoneOnly ? "md:animate-none! md:will-change-auto!" : ""}`}>{children}</div>
    </div>
  );
}
