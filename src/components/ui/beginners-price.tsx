"use client";

import { pricing } from "@/data/pricing";
import { useSpots } from "@/hooks/use-spots";
import { formatNaira } from "@/lib/format";

/**
 * The Beginners Class price, wherever it is shown.
 *
 * While any discounted spot is open: the full fee crossed out, the discount price beside it, and
 * how many spots are left. Once every spot has been paid for: the full fee and nothing else.
 * The numbers come from data/pricing.ts and the live counter (hooks/use-spots.ts).
 *
 * - `count`: how the spots are written. "full" is "14 of 20 discounted spots left", "short" is
 *   "14 left" for tight places, "none" leaves them out where they are shown right beside it.
 * - `stacked`: the three parts under one another instead of in a row.
 *
 * It takes its text size and colour from where it is put.
 */
export default function BeginnersPrice({
  count = "full",
  stacked = false,
  className = "",
}: {
  count?: "full" | "short" | "none";
  stacked?: boolean;
  className?: string;
}) {
  const { left, total, open } = useSpots();
  const full = formatNaira(pricing.fees.beginners);

  if (!open) return <span className={`font-semibold ${className}`}>{full}</span>;

  const spotsInFull = `${left} of ${total} discounted spots left`;

  return (
    <span
      className={`${stacked ? "inline-grid justify-items-start gap-0.5" : "inline-flex flex-wrap items-baseline gap-x-2"} ${className}`}
    >
      <s className="font-normal opacity-70">
        <span className="sr-only">Full fee </span>
        {full}
      </s>
      <span className="font-semibold">
        <span className="sr-only">now </span>
        {formatNaira(pricing.discount.price)}
      </span>
      {count === "full" && <span className="font-normal">{spotsInFull}</span>}
      {count === "short" && (
        <span className="font-normal">
          <span aria-hidden="true">{left} left</span>
          <span className="sr-only">{spotsInFull}</span>
        </span>
      )}
    </span>
  );
}
