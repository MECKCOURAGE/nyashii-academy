/**
 * An amount in naira the way the site writes it: ₦210,000. The grouping is fixed (not taken from
 * the visitor's device), so the server and the browser always write the same thing.
 */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-US")}`;
}

/** The first letters of a name's first two words: "Amina Bello" gives "AB". */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
