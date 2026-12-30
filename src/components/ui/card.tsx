import type { ComponentPropsWithoutRef, ElementType } from "react";

type CardLook = {
  /** Padding: 16px growing to 24px on wide screens, or 16px throughout. */
  padding?: "md" | "sm";
  /** White on the light backgrounds; "glass" is a faint white wash for the dark leather band. */
  tone?: "white" | "glass";
};

/**
 * The classes of a card, for an element that cannot be a <Card> itself (a scroll-revealed list
 * item, a link). Every card has the same 24px corners:
 *
 *   <ScrollReveal as="li" className={cardCls({ padding: "sm" })}>…</ScrollReveal>
 */
export function cardCls({ padding = "md", tone = "white" }: CardLook = {}): string {
  return [
    "rounded-3xl border border-hairline",
    padding === "md" ? "p-4 md:p-6" : "p-4",
    tone === "white" ? "bg-tint-2" : "bg-white/8",
  ].join(" ");
}

type CardProps<T extends ElementType> = CardLook & {
  /** The element to render, e.g. "li" or "article". Defaults to a div. */
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** A white block with a thin outline and rounded corners. */
export default function Card<T extends ElementType = "div">({
  as,
  padding,
  tone,
  className,
  ...props
}: CardProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={`${cardCls({ padding, tone })} ${className ?? ""}`} {...props} />;
}
