import type { ReactNode } from "react";

const tones = {
  white: "",
  /** The lightest tint, for every other band of the home page. */
  tint: "bg-tint-3",
  /** The dark leather band. Text, thin rules and the focus ring switch to their light versions. */
  leather: "on-dark bg-leather text-white",
};

/**
 * A full-width band of the page with the content column inside it.
 *
 * - `id`: where links to this section land, e.g. "curriculum" for /#curriculum.
 * - `labelledBy`: the id of the section's heading, which names it for screen readers.
 * - `top={false}`: no space above, for a section that follows another of the same colour.
 */
export default function Section({
  tone = "white",
  top = true,
  id,
  labelledBy,
  className = "",
  innerClassName = "",
  children,
}: {
  tone?: keyof typeof tones;
  top?: boolean;
  id?: string;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} ${className}`}>
      <div className={`container-site ${top ? "py-12 lg:py-20" : "pb-12 lg:pb-20"} ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}
