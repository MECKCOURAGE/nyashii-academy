"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type CSSProperties, type ElementType } from "react";

type ScrollRevealProps<T extends ElementType> = {
  /** The element to render, e.g. "li" or "figure". Defaults to a div. */
  as?: T;
  /** Milliseconds to wait once the block scrolls in, to stagger neighbours. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Scroll reveal: a block that starts below the screen rises 32px while
 * fading in, once, the first time it scrolls into view (the `[data-reveal]` rules in
 * globals.css). Blocks already on screen when the page opens are left alone, and without
 * JavaScript every block is simply there.
 *
 *   <ScrollReveal as="li" delay={80}>…</ScrollReveal>
 */
export default function ScrollReveal<T extends ElementType = "div">({
  as,
  delay = 0,
  style,
  ...props
}: ScrollRevealProps<T>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      // Wait until the block is a little way into the screen, not just touching its edge.
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag: ElementType = as ?? "div";
  return (
    <Tag ref={ref} data-reveal="" style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties} {...props} />
  );
}
