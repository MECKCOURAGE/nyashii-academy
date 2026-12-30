import { Suspense } from "react";
import AnnouncementBar from "./announcement-bar";
import HeaderBar, { HeaderBarOnPage } from "./header-bar";

/**
 * The top of every page: the announcement strip, which scrolls away, then the navigation, a bar
 * that floats 12px below the top of the screen and stays there as the page scrolls. The
 * `<header>` itself is see-through and lets clicks through; only the bar is solid.
 */
export default function Header() {
  return (
    <>
      <AnnouncementBar />

      <header className="pointer-events-none sticky top-0 z-40 flex h-(--header-h) justify-center px-(--gutter)">
        {/*
          The bar highlights the link of the page being read, which it learns from the address.
          An address Next.js has not built ahead of time (a certificate ID it has not seen) is
          only known once the visitor asks for it, so until then the same bar is shown with no
          link highlighted.
        */}
        <Suspense fallback={<HeaderBar pathname={null} />}>
          <HeaderBarOnPage />
        </Suspense>
      </header>
    </>
  );
}
