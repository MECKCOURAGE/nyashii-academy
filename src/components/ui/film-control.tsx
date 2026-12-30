import type { ComponentPropsWithoutRef } from "react";

/** A round, glassy button on top of a film. `className` can widen it to fit a word beside the icon. */
export default function FilmControl({
  label,
  className = "w-12",
  ...props
}: { label: string } & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-espresso/60 text-white transition-[background-color,color,scale] duration-300 ease-weighted hover:bg-paper hover:text-espresso active:scale-[0.94] ${className}`}
      {...props}
    />
  );
}
