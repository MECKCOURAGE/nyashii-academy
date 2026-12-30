import type { ReactNode } from "react";

export type Fact = { label: string; value: ReactNode };

/**
 * A short list of facts, one to a row: the label on the left, its value on the right. Used for
 * the registration summary and the receipt after registering.
 */
export default function FactRows({ facts, className = "" }: { facts: Fact[]; className?: string }) {
  return (
    <dl className={`grid gap-1.5 ${className}`}>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-lg bg-tint-1 px-2 py-1.5"
        >
          <dt className="caption-2 text-muted">{fact.label}</dt>
          <dd className="body-4 text-right">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
