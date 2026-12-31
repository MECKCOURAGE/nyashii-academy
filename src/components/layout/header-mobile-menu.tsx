import SectionLink from "@/components/ui/section-link";
import TextLink from "@/components/ui/text-link";
import { REGISTER_HREF, navLinks, site } from "@/data/site";
import type { NavLink } from "@/data/types";
import { isCurrent } from "./header-bar";

const items: NavLink[] = [...navLinks, { label: "Register", href: REGISTER_HREF }];

/** Each link arrives 60ms after the one before it; the last never waits longer than 400ms. */
const STEP_MS = 60;
const LONGEST_WAIT_MS = 400;

/**
 * The menu below desktop: a full-height white sheet, blurred over whatever is behind it. It sits
 * under the navigation bar, whose menu button opens and closes it, and its links rise in one
 * after another.
 */
export default function HeaderMobileMenu({
  open,
  pathname,
  onNavigate,
}: {
  open: boolean;
  /** The address of the page being read, or null while it is not known yet. */
  pathname: string | null;
  /** Called when a link is followed, so the menu closes. */
  onNavigate: () => void;
}) {
  const wait = (i: number) => (open ? `${Math.min(i * STEP_MS, LONGEST_WAIT_MS)}ms` : "0ms");
  // With reduced motion the links do not move, so they do not wait their turn either.
  const riseCls = `transition-[opacity,translate] duration-500 ease-weighted motion-reduce:delay-0! ${
    open ? "opacity-100" : "translate-y-6 opacity-0"
  }`;

  return (
    <div
      id="mobile-menu"
      // Closed, the sheet stays in the page so it can fade out: `inert` keeps it out of reach.
      inert={!open}
      // The sheet scrolls on its own; smooth scrolling never moves the page behind it.
      data-lenis-prevent
      className={`fixed inset-0 flex flex-col overflow-y-auto bg-white/94 px-6 pt-24 pb-8 backdrop-blur-xl transition-opacity duration-300 ease-weighted lg:hidden ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Centred when there is room; on a short screen it starts under the bar and scrolls. */}
      <div className="my-auto grid gap-8">
        <nav aria-label="Menu">
          <ul className="grid gap-2">
            {items.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: wait(i) }} className={riseCls}>
                <SectionLink
                  href={item.href}
                  {...(item.external && { target: "_blank", rel: "noopener" })}
                  onClick={onNavigate}
                  aria-current={isCurrent(pathname, item) ? "page" : undefined}
                  className="heading-5 block rounded-lg py-2 aria-[current=page]:text-sand"
                >
                  {item.label}
                  {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <p style={{ transitionDelay: wait(items.length) }} className={`caption-1 ${riseCls}`}>
          {site.contact.addressShort}
          <br />
          <TextLink href={site.contact.phoneHref}>{site.contact.phoneLocal}</TextLink> ({site.contact.phoneNote})
        </p>
      </div>
    </div>
  );
}
