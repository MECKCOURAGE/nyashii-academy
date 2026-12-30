import type { Metadata, Viewport } from "next";
import { manrope } from "./fonts";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SmoothScroll from "@/components/providers/smooth-scroll";
import "./globals.css";
import { site } from "@/data/site";
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

/* Site-wide defaults. Each page adds its own title, description and canonical URL (lib/seo.ts). */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: SITE_TITLE,
    template: `%s | ${site.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [SHARE_IMAGE.url] },
  // Phone numbers on the page are real links already; stop iOS turning other digits into links.
  formatDetection: { telephone: false, address: false, email: false },
};

/* The colour phones give the browser's own bars: the brand's leather brown. */
export const viewport: Viewport = {
  themeColor: "#654321",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Links inside a page scroll smoothly (see globals.css). The data attribute tells Next.js to
    // switch that off while it changes page, so a new page opens at the top at once.
    <html lang="en" data-scroll-behavior="smooth" className={manrope.variable}>
      <body className="flex min-h-dvh flex-col">
        {/* The first thing a keyboard user reaches: jumps past the header to the page itself. */}
        <a
          href="#main"
          className="button-sm sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          {/* The space under the last section is where the footer's rounded top slides over it. */}
          <main id="main" className="flex-1 pb-8">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
