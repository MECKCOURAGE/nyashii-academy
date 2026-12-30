import { findGraduates, type GraduateSearch } from "@/data/graduates";

/*
 * SAMPLE CERTIFICATE LOOKUP. Searches the sample records in data/graduates.ts after a short
 * wait that stands in for the request. In production the body of `searchCertificates` becomes a
 * request to the Academy's records; the Verify page only needs the same answer back.
 */

const SAMPLE_WAIT_MS = 700;

/** Is there enough typed to search for? Checked before asking, so an empty search asks nothing. */
export function isSearchable(query: string): boolean {
  return query.trim().length >= 2;
}

export function searchCertificates(query: string): Promise<GraduateSearch> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(findGraduates(query)), SAMPLE_WAIT_MS);
  });
}
