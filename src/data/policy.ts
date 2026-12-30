import { included } from "./home";
import { discountPercent, pricing } from "./pricing";
import { site } from "./site";
import { formatNaira } from "@/lib/format";

/*
 * The privacy and terms page. A point with `confirm` is not settled: the page marks it "To
 * confirm" and shows the question. Once it is settled, write the answer into `text` and delete
 * the `confirm` line. While any are left the page stays out of search engines.
 */

export interface PolicyPoint {
  text: string;
  /** What the Academy still has to decide or check. */
  confirm?: string;
}

export interface PolicySection {
  id: string;
  title: string;
  intro?: string;
  points: PolicyPoint[];
}

export const policy = {
  title: "Privacy and terms",
  lead: "What we do with your details, what you agree to when you register, and what the public can see about our graduates.",
  updated: "Last updated 29 December 2026",
  confirmLabel: "To confirm",
  draft: (count: number) =>
    `Draft: ${count} points on this page are still to be confirmed by the Academy. They are marked "To confirm".`,
  contents: "On this page",
};

export const policySections: PolicySection[] = [
  {
    id: "privacy",
    title: "Your privacy",
    intro: `${site.name} is run by ${site.operator}. This part explains what happens to the details you give us when you register.`,
    points: [
      {
        text: "What we ask for: your first and last name, email, WhatsApp number, date of birth, gender, state and city, and how you want to pay.",
      },
      {
        text: "Why we ask: to register you, contact you about your class, send your receipt and directions, and put the right name on your certificate.",
      },
      {
        text: "Your date of birth and gender are only for reports to organisations that give grants for training. The reports use numbers only, never names.",
      },
      {
        text: "Card and bank details: you enter these with Paystack, our payment provider. We do not ask for them on our form.",
      },
      {
        text: "Who sees your details: inside the Academy, only the manager and admin staff. Nyashii Leather Stores stores your details and sends our emails.",
      },
      {
        text: "After you graduate, you join the Nyashii Academy Database of Professionals. We use it for hiring, secondment, empowerment programs and grant applications. We share your name, class and contact details with partner brands, government agencies or NGOs only after you say yes.",
      },
      {
        text: "How long we keep your details: 6 months if you register but never pay, and 6 years after your class if you are a student or graduate. The public certificate record is kept permanently.",
      },
      {
        text: `Your rights: under the Nigeria Data Protection Act 2023 you can ask to see, correct or delete your details, or tell us to stop using them. Email ${site.contact.email}. If you are not happy with our answer, you can complain to the Nigeria Data Protection Commission.`,
      },
    ],
  },
  {
    id: "terms",
    title: "Terms of registration",
    intro: "This is what you agree to when you register.",
    points: [
      {
        text: `Your class: registration is for the Beginners Class, which starts on ${site.start.short} and runs for 5 weeks, 3 days a week. Exact days and times are confirmed during onboarding.`,
      },
      {
        text: `The fee: ${formatNaira(pricing.fees.beginners)}. The first ${pricing.discount.spots} paid registrations get up to ${discountPercent}% off and pay ${formatNaira(pricing.discount.price)}.`,
      },
      {
        text: "Your discounted spot is only locked once your payment is confirmed. If you choose to pay at the factory, we hold your registration for 7 days. It ends if you have not paid by then, or by the day the class starts if that comes first.",
      },
      { text: `What the fee covers: ${included.items.map((item) => item.text.charAt(0).toLowerCase() + item.text.slice(1)).join("; ")}.` },
      {
        text: "Refunds: we do not give refunds.",
      },
      {
        text: "Your certificate: to earn a Certificate of Completion you must attend at least 80% of the classes and finish the final project.",
      },
      {
        text: "Minimum age: you must be at least 12 years old to join.",
      },
    ],
  },
  {
    id: "public-list",
    title: "The public certificate list",
    intro: "Anyone can check that a Nyashii certificate is real, on our Verify a Certificate page. To make that possible, graduates are on a public list.",
    points: [
      { text: "What it shows: your name, your photo, the class you attended, its start and end dates, and your Certificate ID." },
      { text: "What it never shows: your phone number, email, home address or payment details." },
      { text: "How people find you: by typing your name or Certificate ID, or by scanning the QR code on your certificate." },
      {
        text: "When you are added: after you complete your class. Registering alone does not put you on the list.",
      },
      {
        text: "Your photo: we do not ask for one when you register. We take it at the end of your class.",
      },
      {
        text: "Staying on the list: we do not remove graduates, so that every certificate can always be checked. This does not take away your legal rights, listed under Your privacy.",
      },
    ],
  },
];

export const openPoints = policySections.flatMap((section) => section.points).filter((point) => point.confirm).length;
export const hasOpenPoints = openPoints > 0;
