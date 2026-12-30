import type { Graduate } from "./types";

/*
 * SAMPLE GRADUATE RECORDS. The names are made up; nobody has graduated yet. In production this
 * file is replaced by the Academy's real records (a database or an API). Everything else reads
 * graduates only through the three functions at the bottom.
 *
 * A record holds only what the public page may show. Phone numbers, emails, home addresses and
 * payment details must never be added here.
 */
const SAMPLE_GRADUATES: Graduate[] = [
  { id: "NYL-2027-BEG-001", name: "Amina Bello" },
  { id: "NYL-2027-BEG-002", name: "Chinedu Okafor" },
  { id: "NYL-2027-BEG-003", name: "Folasade Adeyemi" },
  { id: "NYL-2027-BEG-004", name: "Ibrahim Musa" },
  { id: "NYL-2027-BEG-005", name: "Ngozi Eze" },
  { id: "NYL-2027-BEG-006", name: "Tamuno Briggs" },
].map((g) => ({ ...g, classLabel: "Beginners Class", start: "8 February 2027", end: "12 March 2027" }));

/** What a Certificate ID looks like: NYL, the year, the class code, a number. */
const ID_PATTERN = /^NYL-\d{4}-[A-Z]{3}-\d{3}$/;

/** Trims the text and squeezes runs of spaces into one. */
function normalise(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

/** A Certificate ID as it is stored: upper case, no spaces. */
export function normaliseId(id: string): string {
  return normalise(id).toUpperCase().replace(/\s/g, "");
}

export function getGraduates(): Graduate[] {
  return SAMPLE_GRADUATES;
}

/** The graduate with this Certificate ID, however the ID was typed. */
export function getGraduate(id: string): Graduate | undefined {
  const wanted = normaliseId(id);
  return SAMPLE_GRADUATES.find((g) => g.id === wanted);
}

export type GraduateSearch =
  /** Nothing worth searching for was typed. */
  | { kind: "invalid"; query: string; results: [] }
  /** A Certificate ID: one exact match or none. */
  | { kind: "id"; query: string; results: Graduate[] }
  /** Anything else is treated as part of a name. */
  | { kind: "name"; query: string; results: Graduate[] };

/** Looks a graduate up by Certificate ID or by part of their name. */
export function findGraduates(query: string): GraduateSearch {
  const q = normalise(query);
  if (q.length < 2) return { kind: "invalid", query: q, results: [] };

  const asId = normaliseId(q);
  if (ID_PATTERN.test(asId) || asId.startsWith("NYL-")) {
    const match = getGraduate(asId);
    return { kind: "id", query: asId, results: match ? [match] : [] };
  }

  const needle = q.toLowerCase();
  return { kind: "name", query: q, results: SAMPLE_GRADUATES.filter((g) => g.name.toLowerCase().includes(needle)) };
}
