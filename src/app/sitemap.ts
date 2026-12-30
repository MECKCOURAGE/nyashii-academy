import type { MetadataRoute } from "next";
import { getGraduates } from "@/data/graduates";
import { hasOpenPoints } from "@/data/policy";
import { POLICY_HREF, REGISTER_HREF, VERIFY_HREF, graduateHref, site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

/*
 * /sitemap.xml: every public page, for search engines. Graduates' certificate pages are listed
 * once the records are real; the sample ones are left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl(REGISTER_HREF), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl(VERIFY_HREF), changeFrequency: "monthly", priority: 0.7 },
    // Left out, and kept out of search results, while points on it are still to be confirmed.
    ...(hasOpenPoints ? [] : [{ url: absoluteUrl(POLICY_HREF), changeFrequency: "yearly" as const, priority: 0.3 }]),
    ...(site.sampleData
      ? []
      : getGraduates().map((graduate) => ({
          url: absoluteUrl(graduateHref(graduate.id)),
          changeFrequency: "yearly" as const,
          priority: 0.4,
        }))),
  ];
}
