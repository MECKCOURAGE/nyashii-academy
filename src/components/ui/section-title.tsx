import type { ElementType, ReactNode } from "react";

/** The small label above a heading, in the quieter text colour. */
export function Kicker({
  as: Tag = "p",
  className = "",
  children,
}: {
  /** The element to render, e.g. "span" inside a link. */
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`caption-3 text-muted ${className}`}>{children}</Tag>;
}

/**
 * A section's label, heading and optional opening line, no wider than 680px.
 *
 *   <SectionTitle id="faq-title" kicker="Questions" title="Quick FAQ" />
 */
export default function SectionTitle({
  kicker,
  title,
  text,
  id,
  className = "",
}: {
  kicker?: string;
  title: ReactNode;
  text?: ReactNode;
  /** The heading's id, so its section can be named after it (`labelledBy` on Section). */
  id?: string;
  className?: string;
}) {
  return (
    <div className={`grid max-w-[680px] gap-3 ${className}`}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 id={id} className="heading-5 md:heading-4 lg:heading-3">
        {title}
      </h2>
      {text && <p className="body-3 text-muted">{text}</p>}
    </div>
  );
}
