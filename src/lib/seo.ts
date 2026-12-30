import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

/*
 * Search and sharing metadata, built the same way for every page.
 *
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the layout's whole
 * `openGraph` object. So every page goes through `pageMetadata`, which always includes the site-wide
 * fields (site name, locale, the sharing picture) alongside the page's own title, description and
 * canonical URL.
 */

/** The home page's browser-tab title, and the default for any page without its own. */
export const SITE_TITLE = `${site.name} | Shoemaking school in Kubwa, Abuja`;

export const SITE_DESCRIPTION = site.description;

/** The picture shown when a page is shared: the Nyashii Leather team. */
export const SHARE_IMAGE = {
  url: photos.team.src,
  width: photos.team.width,
  height: photos.team.height,
  alt: photos.team.alt,
};

/** Fields every page's Open Graph data carries. */
const OPEN_GRAPH_BASE = { siteName: site.name, locale: "en_NG", images: [SHARE_IMAGE] };

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/**
 * Metadata for one page: <title>, description, canonical URL, and the Open Graph / X card for
 * link previews.
 */
export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  absoluteTitle = false,
  noIndex = false,
}: {
  title: string;
  /** Left out, the page uses the site's description. */
  description?: string;
  /** The page's path, e.g. "/register". Becomes its canonical URL. */
  path: string;
  /** Use `title` as-is instead of "Title | Nyashii Leather Academy". */
  absoluteTitle?: boolean;
  /** Keep the page out of search results (sample records, "not found" answers). */
  noIndex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { ...OPEN_GRAPH_BASE, type: "website", url: path, title: fullTitle, description },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SHARE_IMAGE.url] },
  };
}
