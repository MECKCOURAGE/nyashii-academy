"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSpots } from "@/hooks/use-spots";

/**
 * The discounted spots as a row of marks, one each: dark for a spot still open, faded for one
 * already paid for.
 *
 * - `inline`: thin marks in one row, to sit beside a line of text.
 * - otherwise: wider marks in two rows, filling the box they are in.
 */
export function SpotsDots({ inline = false, className = "" }: { inline?: boolean; className?: string }) {
  const { total, taken } = useSpots();
  const columns = inline ? `repeat(${total}, 4px)` : `repeat(${Math.ceil(total / 2)}, minmax(0, 1fr))`;

  return (
    <span
      aria-hidden="true"
      style={{ gridTemplateColumns: columns } as CSSProperties}
      className={`${inline ? "inline-grid gap-0.5" : "grid gap-1"} ${className}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`${inline ? "h-3 rounded-xs" : "h-2 rounded-full"} ${i < taken ? "bg-tint-3" : "bg-leather"}`}
        />
      ))}
    </span>
  );
}

/**
 * "14 of 20 discounted spots left", from the live counter. Once every spot is taken it shows
 * `fallback` instead (nothing, unless one is given). It takes its text size from where it is put.
 */
export default function SpotsLeft({
  className = "",
  fallback = null,
}: {
  className?: string;
  fallback?: ReactNode;
}) {
  const { left, total, open } = useSpots();
  if (!open) return fallback;

  return (
    <span className={className}>
      <strong>
        {left} of {total}
      </strong>{" "}
      discounted spots left
    </span>
  );
}
