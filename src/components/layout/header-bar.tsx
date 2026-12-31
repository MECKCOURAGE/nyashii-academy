"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { useLenis } from "lenis/react";

import Button from "@/components/ui/button";
import SectionLink from "@/components/ui/section-link";
import { REGISTER_HREF, navLinks } from "@/data/site";
import type { NavLink } from "@/data/types";
import HeaderMobileMenu from "./header-mobile-menu";

/**
 * Is the visitor on this link's page, or on a page under it (a graduate's page under "Verify a
 * Certificate")? A link to a section ("/#faq") is never the current page.
 */
export function isCurrent(pathname: string | null, item: NavLink): boolean {
  if (!pathname || item.href.includes("#")) return false;
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/**
 * The navigation bar: the links (from desktop up), the Register button, and below
 * desktop the menu button with the full-height menu it opens.
 *
 * `pathname` is the address of the page being read, or null while it is not known yet.
 */
export default function HeaderBar({ pathname }: { pathname: string | null }) {
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: the page behind it stops scrolling and cannot be reached with the
  // keyboard, Escape closes the menu, and so does widening the window to the desktop layout.
  useEffect(() => {
    if (!menuOpen) return;

    lenis?.stop();

    const behind = [
      document.getElementById("main"),
      document.querySelector("footer"),
    ];

    behind.forEach((el) => el?.setAttribute("inert", ""));

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    const desktop = window.matchMedia("(min-width: 64rem)");

    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      lenis?.start();
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen, lenis]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* 66px tall: 8px of padding around 48px controls. */}
      <nav
        aria-label="Main"
        // The logo stands at the top left of the page (page-logo.tsx), so where a centred bar would touch it, the bar keeps to the right.
        className="pointer-events-auto relative z-10 mt-3 flex items-center gap-2 self-start rounded-full border border-hairline bg-white/72 p-2 shadow-[0_8px_24px_rgb(101_67_33/0.08)] backdrop-blur-lg max-[1139.98px]:ml-auto"
      >
        {/* Desktop navigation with a shared sliding active/hover background. */}
        <LayoutGroup id="header-navigation">
          <ul
            className="hidden gap-0.5 lg:flex"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {navLinks.map((item) => {
              const active = isCurrent(pathname, item);
              const highlighted = hoveredLink
                ? hoveredLink === item.href
                : active;

              return (
                <li key={item.href}>
                  <SectionLink
                    href={item.href}
                    {...(item.external && { target: "_blank", rel: "noopener" })}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHoveredLink(item.href)}
                    className="title-4 relative isolate flex min-h-10 items-center rounded-full px-3 py-2 whitespace-nowrap"
                  >
                    {highlighted && (
                      <motion.span
                        layoutId="nav-highlight"
                        className="absolute inset-0 -z-10 rounded-full bg-tint-3"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}

                    <span>{item.label}</span>
                    {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        <Button
          href={REGISTER_HREF}
          size="sm"
          aria-current={pathname === REGISTER_HREF ? "page" : undefined}
          onClick={closeMenu}
          // Under 430px the badge would not fit beside the logo and the menu button, so the words stand alone.
          className="aria-[current=page]:bg-tint-3! aria-[current=page]:text-leather! aria-[current=page]:shadow-none! aria-[current=page]:*:data-badge:bg-leather aria-[current=page]:*:data-badge:text-white max-[429.98px]:px-4 max-[429.98px]:*:data-badge:hidden"
        >
          Register
        </Button>

        {/* Two lines that cross into an X while the menu is open. */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative grid size-12 cursor-pointer place-items-center rounded-full transition-[background-color,scale] duration-300 ease-weighted hover:bg-tint-2 active:scale-[0.98] lg:hidden"
        >
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-500 ease-weighted ${
              menuOpen ? "rotate-45" : "-translate-y-[5px]"
            }`}
          />

          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-500 ease-weighted ${
              menuOpen ? "-rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </nav>

      <HeaderMobileMenu
        open={menuOpen}
        pathname={pathname}
        onNavigate={closeMenu}
      />
    </>
  );
}

/** The navigation bar, with the link of the page being read highlighted. */
export function HeaderBarOnPage() {
  return <HeaderBar pathname={usePathname()} />;
}