import { discountPercent, pricing } from "./pricing";
import type { NavLink, SocialLink } from "./types";

/*
 * Facts about the Academy and its navigation. The wording comes from the "Nyashii Leather
 * Academy: Website Brief"; the contact details and social links are those of the Nyashii Leather
 * store.
 */

/** The main store. The navigation bar and the footer link back to it. */
const STORE_URL = "https://www.nyashii.com";

export const site = {
  name: "Nyashii Leather Academy",
  /** Where the Academy's own site lives. Certificate QR codes point to <url>/verify/<ID>. */
  url: "https://academy.nyashii.com",
  description:
    "Practical, hands-on training in shoemaking, bags, wallets, belts, and leather apparel, right on the factory floor in Kubwa, Abuja. Beginners Class starts 8th February 2027.",
  parent: "Nyashii Leather",
  operator: "Taime Capital Partners Limited",
  /**
   * SAMPLE DATA SWITCH. While this is true the payments, the spots counter and the graduate
   * records are samples, the Verify page offers "Try a sample", and
   * sample certificates stay out of search engines.
   * Set it to false once lib/payments.ts, lib/spots-store.ts and data/graduates.ts talk to the
   * real services.
   */
  sampleData: true,
  /** The pioneer Beginners Class. */
  start: {
    long: "Monday, 8th February 2027",
    short: "8th February 2027",
    /** For the seal in the hero: day and month, then the year. */
    dayMonth: "8th Feb",
    year: "2027",
  },
  contact: {
    email: "hello@nyashii.com",
    emailHref: "mailto:hello@nyashii.com",
    /* The international form, used in the footer. */
    phone: "+234 817 130 0001",
    /* The form the brief uses in running text. */
    phoneLocal: "08171300001",
    phoneNote: "Calls & WhatsApp",
    /* Opens the phone's dialer. */
    phoneHref: "tel:+2348171300001",
    /* WhatsApp click-to-chat: wa.me/<country code + number, digits only>. */
    whatsappHref: "https://wa.me/2348171300001",
    /* The same chat, with the visitor's first message already written. */
    whatsappGreetingHref:
      "https://wa.me/2348171300001?text=Hello%21+I+have+a+question+about+Nyashii+Leather+Academy.",
    hub: "Factory & Training Hub",
    address: ["10 Ellicot Citi Street", "F01 Kubwa, Abuja, FCT", "Nigeria."],
    /* The same address on one line, for sentences. */
    addressShort: "10 Ellicot Citi Street, F01 Kubwa, Abuja.",
    mapHref: "https://www.google.com/maps/search/?api=1&query=10+Ellicot+Citi+Street+F01+Kubwa+Abuja",
  },
};

/** The two facts in the strip above the header. The second is only true while spots are open. */
export const announcement = {
  start: `Starts ${site.start.short}`,
  discount: `First ${pricing.discount.spots} Paid Registrations Get Up to ${discountPercent}% Off`,
};

export const REGISTER_HREF = "/register";
export const VERIFY_HREF = "/verify";
export const POLICY_HREF = "/privacy-and-terms";

/** A graduate's public certificate page. */
export function graduateHref(id: string): string {
  return `${VERIFY_HREF}/${encodeURIComponent(id)}`;
}

/** Header links, left to right. The Register button comes after them. */
export const navLinks: NavLink[] = [
  { label: "Academy", href: "/" },
  { label: "Curriculum", href: "/#curriculum" },
  { label: "FAQ", href: "/#faq" },
  { label: "Verify a Certificate", href: VERIFY_HREF },
  { label: "Visit Store", href: STORE_URL, external: true },
];

/** Footer "Academy": the pages and sections of this site. */
export const footerAcademyLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Curriculum", href: "/#curriculum" },
  { label: "Location", href: "/#location" },
  { label: "FAQ", href: "/#faq" },
  { label: "Register", href: REGISTER_HREF },
  { label: "Verify a Certificate", href: VERIFY_HREF },
  { label: "Privacy and terms", href: POLICY_HREF },
];

/** Footer "Nyashii Leather": the store this Academy belongs to. These open in a new tab. */
export const footerStoreLinks: NavLink[] = [
  { label: "Visit the store", href: STORE_URL },
  { label: "About us", href: `${STORE_URL}/pages/about-us` },
  { label: "Contact", href: `${STORE_URL}/pages/contact` },
];

/**
 * Footer "Terms and policies": the store's own pages. Its shipping and refund policies are about
 * shoe orders, so they are left out here.
 */
export const footerPolicyLinks: NavLink[] = [
  { label: "Privacy policy", href: `${STORE_URL}/policies/privacy-policy` },
  { label: "Terms of service", href: `${STORE_URL}/policies/terms-of-service` },
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/nyashiileathershoes" },
  { label: "TikTok", href: "https://www.tiktok.com/@nyashiileathershoesng" },
  { label: "TikTok US", href: "https://www.tiktok.com/@nyashiileathershoesus" },
  { label: "YouTube", href: "https://www.youtube.com/@nyashiileathers4583" },
  { label: "Threads", href: "https://www.threads.net/@nyashiileathershoes" },
  { label: "LinkedIn", href: "https://www.linkedin.com/showcase/nyashiileather/" },
];
