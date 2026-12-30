import { formatNaira } from "@/lib/format";
import type { ClassKey } from "./types";

/*
 * PRICES AND THE DISCOUNT. This is the one file to edit when a fee, the discount price or the
 * number of discounted spots changes. Every price on the site, and every sentence that mentions
 * the discount, is built from the numbers below.
 */
export const pricing = {
  /** What each class costs, in naira. `null` is a price not set yet: it shows as "Price coming soon". */
  fees: {
    beginners: 210_000 as number,
    intermediate: null as number | null,
    advanced: null as number | null,
    professional: null as number | null,
  } satisfies Record<ClassKey, number | null>,

  /** Shown in place of a price that is not set yet. */
  notSet: "Price coming soon",

  /** The launch discount. It applies to the Beginners Class and to no other class. */
  discount: {
    classKey: "beginners" as const,
    /** What a discounted registration pays, in naira. */
    price: 105_000,
    /** How many paid registrations get the discount price. */
    spots: 20,
  },
};

/** The discount as a whole percentage of the full fee: 50 for ₦105,000 off ₦210,000. */
export const discountPercent = Math.round(
  (1 - pricing.discount.price / pricing.fees[pricing.discount.classKey]) * 100,
);

/** Has this class been given a price yet? */
export const isPriced = (classKey: ClassKey) => pricing.fees[classKey] !== null;

/** What a class costs, in words: "₦210,000", or "Price coming soon". */
export function priceText(classKey: ClassKey): string {
  const fee = pricing.fees[classKey];
  return fee === null ? pricing.notSet : formatNaira(fee);
}

/** What a Beginners registration costs right now: the discount price while a discounted spot is open. */
export function amountDue(spotsLeft: number): number {
  return spotsLeft > 0 ? pricing.discount.price : pricing.fees.beginners;
}
