import { pricing } from "./pricing";
import { REGISTER_HREF, VERIFY_HREF, site } from "./site";
import type { IconItem, Step } from "./types";

/* Home page wording, section by section, in the brief's own words. */

export const hero = {
  /* The headline's three statements, each on a line of its own. */
  lines: ["Learn the Craft.", "Build the Brand.", "Own the Future."],
  sub: "Practical, hands-on training in shoemaking, bags, wallets, belts, and leather apparel. Right on the factory floor in Kubwa, Abuja.",
  primary: { label: "Register for Beginners Class", href: REGISTER_HREF },
  secondary: { label: "Verify a Certificate", href: VERIFY_HREF },
};

/** The rule about the discount, from the FAQ. Shown wherever the discount is offered. */
export const discountRule = `Your spot in the first ${pricing.discount.spots} discount is only locked once payment is confirmed.`;

export const included = {
  kicker: "What you get",
  title: "Every Student Gets (No Extra Fees)",
  note: "No hidden charges.",
  items: [
    { icon: "toolkit", text: "A mini shoemaking toolkit to take home" },
    { icon: "lessons", text: "Step-by-step lessons on leathercraft basics & fundamentals" },
    { icon: "training", text: "Hands-on training with shoemaking and bag-making tools and machinery" },
    { icon: "materials", text: "All materials for their final graduation project" },
    { icon: "certificate", text: "A Certificate of Completion with a unique QR verification code" },
  ] satisfies IconItem[],
};

/** How registering works. Each line restates the FAQ's "How do I register and pay?". */
export const steps = {
  kicker: "How it works",
  title: "Three steps to your spot",
  items: [
    {
      n: 1,
      title: "Register",
      text: `Register online on our website or walk into our factory at ${site.contact.addressShort}.`,
    },
    { n: 2, title: "Pay", text: `Pay online or at the Kubwa factory. ${discountRule}` },
    {
      n: 3,
      title: "Start",
      text: `The pioneer Beginners Class kicks off on ${site.start.short}. Exact class days and times will be confirmed during onboarding.`,
    },
  ] satisfies Step[],
};

export const location = {
  kicker: "Location",
  title: "Location & Easy Access (Kubwa, Abuja)",
  intro: "Our factory sits in F01, Kubwa, Abuja (10 Ellicot Citi Street), right in the heart of convenience:",
  /** In the middle of the ring of nearby areas. */
  here: "Kubwa",
  nearbyLead: "Roughly 10 minutes away from",
  areas: ["Gwarinpa", "Dutse", "Dawaki", "Karsana", "Katampe Extension"],
  stayQuestion: "Coming from outside Abuja or abroad?",
  stayAnswer:
    "No stress. There are plenty of clean hotels, short-lets, and serviced apartments right on our same street and across F01 Kubwa.",
  mapLabel: "Open in Google Maps",
};

export const alumni = {
  kicker: "After graduation",
  title: "Why Our Alumni Database Matters (Jobs & Grants)",
  lead: "Graduating is just the start.",
  intro: "Every student joins the Nyashii Academy Database of Professionals, which we actively use for:",
  items: [
    { icon: "hiring", text: "Direct hiring into Nyashii Leather" },
    { icon: "secondment", text: "Secondment opportunities with partner brands and workshops" },
    { icon: "empowerment", text: "Empowerment programs for youth and women" },
    {
      icon: "grants",
      text: "Grant applications with government agencies and NGOs (giving them real, verified proof of impact)",
    },
  ] satisfies IconItem[],
};
