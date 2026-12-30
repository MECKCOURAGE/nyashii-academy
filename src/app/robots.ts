import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/*
 * /robots.txt. Everything may be crawled. (Sample certificates and "not verified" answers are
 * kept out of search by their own "noindex" tags instead: blocking them here would stop search
 * engines from ever reading those tags.)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
