import SectionLink from "@/components/ui/section-link";
import { site } from "@/data/site";
import Logo from "./logo";

/**
 * The logo at the top left of every page, on the same line as the navigation bar. Put it first on
 * the page: it takes no room, sits in the strip the header leaves clear, and scrolls away.
 */
export default function PageLogo({ current = false }: { current?: boolean }) {
  return (
    <div className="relative z-2">
      <div className="container-site absolute inset-x-0 top-[calc(12px-var(--header-h))] flex h-16.5 items-center">
        <SectionLink
          href="/"
          aria-label={`${site.name}, home`}
          aria-current={current ? "page" : undefined}
          className="flex min-h-11 items-center rounded-full"
        >
          <Logo />
        </SectionLink>
      </div>
    </div>
  );
}
