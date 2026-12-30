import { photos } from "./photos";
import type { AcademyClass } from "./types";

/*
 * The four classes and their curriculum. The wording is the brief's. Prices are not written here:
 * they come from data/pricing.ts.
 */
export const classes: AcademyClass[] = [
  {
    key: "beginners",
    level: "One",
    name: "Beginners Class",
    short: "Beginners",
    schedule: "5 weeks (3 days/week)",
    status: "Open",
    open: true,
    tagline: "From Zero to Your First Handcrafted Piece.",
    who: "Complete beginners, career switchers, students, and creatives with zero experience who want to learn properly from scratch.",
    learn: [
      "Leather basics and tool handling",
      "Simple pattern drafting",
      "Neat cutting and edge finishing",
      "Foundational shoemaking (lasting, soles, straps)",
      "Intro small leather goods (cardholders and belts)",
    ],
    project: "A finished pair of hand-lasted leather slippers/slides or a matching minimalist wallet and belt set.",
    outcome:
      "You leave able to make clean, sellable items on your own. Great for starting a side hustle, taking custom orders, or stepping into an entry-level workshop role.",
    photo: photos.slippers,
  },
  {
    key: "intermediate",
    level: "Two",
    name: "Intermediate Class",
    short: "Intermediate",
    schedule: "Dates coming soon",
    status: "Coming Soon",
    open: false,
    tagline: "Precision, Structure, and Market-Ready Polish.",
    who: "Beginners graduates and self-taught makers who can already sew or glue, but want cleaner finishing, stronger structure, and consistent sizing.",
    learn: [
      "Multi-piece pattern drafting and size grading",
      "Industrial sewing machines plus hand saddle-stitching",
      "Structured closed shoes (loafers/derbies/mules)",
      "Lined bags and bifold wallets",
      "Quality control",
      "Local sourcing",
    ],
    project: "One pair of structured closed shoes or a lined crossbody/tote bag paired with a bifold wallet.",
    outcome:
      'Moves your work from "just handmade" to proper retail quality. You can supply boutiques, charge better prices, and qualify for recruitment or secondment at established brands like Nyashii Leather.',
    photo: photos.loafers,
  },
  {
    key: "advanced",
    level: "Three",
    name: "Advanced Class",
    short: "Advanced",
    schedule: "Dates coming soon",
    status: "Coming Soon",
    open: false,
    tagline: "Complex Silhouettes, Bespoke Craft, and Small-Batch Production.",
    who: "Experienced artisans, Intermediate graduates, and indie brand owners ready to tackle luxury pieces and small production runs.",
    learn: [
      "Boots (Chelsea/combat/tactical)",
      "Sneakers",
      "Structured travel bags (briefcases/weekenders)",
      "Working with specialty leathers (like crocodile print and suede)",
      "Prototyping/tech packs",
      "Branding/lookbooks",
      "Managing 2 to 5 junior makers",
    ],
    project:
      "A bespoke pair of boots or a structured briefcase/weekender bag, delivered with a tech pack and full unit costing sheet.",
    outcome: "Opens doors to high-ticket bespoke orders, school/corporate contracts, and export-ready fashion lines.",
    photo: photos.boot,
  },
  {
    key: "professional",
    level: "four",
    name: "Professional Class",
    short: "Professional",
    schedule: "Dates coming soon",
    status: "Coming Soon",
    open: false,
    tagline: "Build, Scale, and Run a Serious Leather Business.",
    who: "Founders, workshop managers, investors, and Advanced graduates ready to think and operate like a modern Nigerian manufacturing CEO.",
    learn: [
      "Factory layout and machine setup",
      "Costing and profit margins (COGS, pricing, break-even)",
      "Bulk tannery sourcing",
      "B2B/wholesale and government/institutional contracting",
      "E-commerce and export shipping (DHL/UPS)",
      "Team SOPs",
      "Pitching for grants or funding",
    ],
    project:
      "A 3-piece commercial mini-collection plus a complete Business & Scale Plan (factory layout, costing, 12-month projections, and pitch deck).",
    outcome:
      "Saves you from costly trial-and-error. Gives you the full operational and financial playbook to build a sustainable, job-creating Made-in-Nigeria leather brand.",
    photo: photos.shelves,
  },
];

/** The class the discount applies to, which is also the one open for registration. */
export const beginnersClass = classes[0];

/** The labels the brief uses for each part of a class's curriculum. */
export const curriculumLabels = {
  kicker: "Curriculum",
  title: "Simplified Curriculum Breakdown (All 4 Classes)",
  who: "Who It Is For",
  learn: "What You Will Learn",
  project: "Final Project",
  outcome: "Outcome & Real-World Value",
};
