import type { ReactNode } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";

/*
 * Small marks used across the pages: the icon in a square, the badge that leads a result, a
 * note in a tinted box, and a list of ticked lines.
 */

const tileTones = {
  /** On white cards. */
  tint: "bg-tint-2",
  /** Inside a tinted box. */
  white: "bg-white",
  /** On the dark leather band. */
  glass: "bg-white/12",
  /** Something went wrong or is missing. */
  alert: "bg-danger-tint text-danger",
};

/** An icon (20px) in a 40px rounded square. */
export function IconTile({ tone = "tint", children }: { tone?: keyof typeof tileTones; children: ReactNode }) {
  return (
    <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-lg ${tileTones[tone]}`}>
      {children}
    </span>
  );
}

const badgeTones = {
  /** Paid, or a verified graduate. */
  success: "bg-success text-white",
  /** Registered, payment still to come. */
  pending: "bg-tint-3 text-leather",
  /** No such certificate. */
  missing: "bg-danger-tint text-danger",
};

/** The label that leads a result: an icon (20px) and a word or two. */
export function Badge({ tone = "success", children }: { tone?: keyof typeof badgeTones; children: ReactNode }) {
  return (
    <p className={`body-4 inline-flex items-center gap-2 justify-self-start rounded-full px-3 py-2 ${badgeTones[tone]}`}>
      {children}
    </p>
  );
}

/** A note in a tinted box: an icon (16px), then a sentence. */
export function Callout({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <p className="caption-1 flex items-start gap-2 rounded-2xl bg-tint-2 px-4 py-3">
      <span aria-hidden="true" className="mt-0.5 shrink-0">
        {icon}
      </span>
      <span>{children}</span>
    </p>
  );
}

/** A list of short lines, each with a tick in front. */
export function TickList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <CheckIcon size={16} className="mt-0.5 shrink-0 text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
