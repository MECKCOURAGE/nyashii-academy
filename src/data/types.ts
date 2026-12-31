export interface NavLink {
  label: string;
  href: string;
  /** On another site: it opens in a new tab. */
  external?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

/** A photograph in public/images, with its real size so the page does not jump while it loads. */
export interface Photo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

/** A film in public/videos, with its real size so the page does not jump while it loads. */
export interface Film {
  src: string;
  /** A smaller copy for phones. */
  srcSmall?: string;
  /** The still picture shown until the film plays. */
  poster: string;
  /** What the film shows, for screen readers. */
  label: string;
  width: number;
  height: number;
}

/* ---------- Classes ---------- */

export type ClassKey = "beginners" | "intermediate" | "advanced" | "professional";

/** One of the Academy's four classes: its price is in data/pricing.ts. */
export interface AcademyClass {
  key: ClassKey;
  level: string;
  /** "Beginners Class" */
  name: string;
  /** "Beginners" */
  short: string;
  /** "5 weeks (3 days/week)" */
  schedule: string;
  /** "Open" or "Coming Soon" */
  status: string;
  /** Can a visitor register for it today? */
  open: boolean;
  tagline: string;
  who: string;
  learn: string[];
  project: string;
  outcome: string;
  /** A piece from the Nyashii Leather store, shown beside the class. Not student work. */
  photo: Photo;
}

/* ---------- Home ---------- */

/** A line of text with a picture. `icon` is a name the component showing it knows how to draw. */
export interface IconItem {
  icon: string;
  text: string;
}

export interface Step {
  n: number;
  title: string;
  text: string;
}

/**
 * One question and its answer. The answer about fees carries `fees: true`: on the page it is
 * written with the live discount price instead of the plain text here.
 */
export interface Faq {
  question: string;
  answer: string;
  fees?: boolean;
}

/* ---------- Certificates ---------- */

/** What the public certificate page shows about a graduate, and nothing more. */
export interface Graduate {
  /** Certificate ID, e.g. "NYL-2027-BEG-001". */
  id: string;
  name: string;
  classLabel: string;
  start: string;
  end: string;
}
