import { formatNaira } from "@/lib/format";
import { classes } from "./classes";
import { discountRule } from "./home";
import { discountPercent, priceText, pricing } from "./pricing";
import { site } from "./site";
import type { Faq } from "./types";

const { fees, discount } = pricing;

/** The second half of the fees answer: what the other three classes cost. */
export const otherFeesSentence = classes
  .filter((c) => c.key !== discount.classKey)
  .map((c) => `${c.short}: ${priceText(c.key)}.`)
  .join(" ");

/** What the discount is, as the brief puts it. */
export const discountSentence = `the first ${discount.spots} paid registrations get up to ${discountPercent}% off`;

/*
 * Home: the brief's "Quick FAQ", word for word. The fees answer is built from data/pricing.ts so
 * that it can never disagree with the prices shown elsewhere.
 */
export const faqs: Faq[] = [
  {
    question: "When does the next class start?",
    answer: `Our pioneer Beginners Class kicks off on ${site.start.short} and runs for 5 weeks (3 days a week). Exact class days and times will be confirmed during onboarding. Other classes will be scheduled later.`,
  },
  {
    question: "How much is it and is there a discount?",
    answer: `Beginners is ${formatNaira(fees.beginners)}, and ${discountSentence}. ${otherFeesSentence}`,
    fees: true,
  },
  {
    question: "Are tools and materials included?",
    answer:
      "Yes. Your fee covers a mini toolkit, a branded Nyashii Academy t-shirt, all raw materials for your final project, and your Certificate of Completion. No hidden charges.",
  },
  {
    question: "How do I register and pay?",
    answer: `Register online on our website or walk into our factory at ${site.contact.addressShort}. ${discountRule}`,
  },
  {
    question: "Where exactly is the factory?",
    answer: "F01, Kubwa, Abuja, about 10 minutes from Gwarinpa, Dutse, Dawaki, Karsana, and Katampe Extension.",
  },
  {
    question: "I do not live in Abuja. Where can I stay?",
    answer:
      "We welcome students from all over Nigeria and abroad. Plenty of hotels, short-lets, and serviced apartments are on our same street and inside F01 Kubwa.",
  },
  {
    question: "Is it theory or hands-on?",
    answer:
      "Both, with heavy focus on real factory-floor practice. Every student leaves with a finished project they made themselves.",
  },
  {
    question: "Is it only shoemaking?",
    answer: "No. We cover shoes, bags, wallets, belts, and other leather apparel across our tracks.",
  },
  {
    question: "What happens after graduation?",
    answer:
      "You join the Nyashii Academy Database of Professionals, which supports recruitment, secondment, empowerment programs, and helps Nyashii secure government and NGO grants.",
  },
  {
    question: "Can I attend if I have a 9-to-5 job or live abroad?",
    answer:
      "Yes. The 3-days-a-week schedule gives flexibility, and our upcoming Summer and Executive classes are built specifically for busy schedules.",
  },
];
