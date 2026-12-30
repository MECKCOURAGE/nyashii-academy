"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useLenis } from "lenis/react";

/**
 * A link to a page of this site, or to a section of one (e.g. "/#faq").
 *
 * From another page it is an ordinary link: the page changes and opens at that section. On the
 * page that already holds the section there is no page to change, so the click is left to smooth
 * scrolling: the page glides to the section and the address gets its "#faq".
 */
export default function SectionLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const lenis = useLenis();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    // A click that opens a new tab or window is the browser's to handle.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = new URL(href, window.location.href);
    if (!target.hash || target.pathname !== window.location.pathname) return;

    // Same page: stop the page change. Smooth scrolling sees the same click and does the scrolling.
    event.preventDefault();
    window.history.pushState(null, "", target.hash);
    // Without smooth scrolling (it has not started yet), jump there directly.
    if (!lenis) document.getElementById(target.hash.slice(1))?.scrollIntoView();
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
