import type { ReactNode } from "react";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";

/**
 * A card that opens to show more: a question with its answer. A native <details>, so it works
 * with the keyboard and without JavaScript. The plus turns into a cross while the card is open,
 * and the content fades in (see `[data-answer]` in globals.css).
 *
 *   <Disclosure title="Is it only shoemaking?">…</Disclosure>
 */
export default function Disclosure({
  title,
  open,
  children,
}: {
  title: string;
  /** Start open. */
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      className="group rounded-3xl border border-hairline bg-white transition-colors duration-300 ease-weighted open:bg-tint-2 hover:bg-tint-2"
      open={open}
    >
      <summary className="title-3 flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-6 py-4 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <PlusIcon size={20} className="shrink-0 transition-transform duration-500 ease-weighted group-open:rotate-45" />
      </summary>
      <div data-answer="" className="px-6 pb-6">
        {children}
      </div>
    </details>
  );
}
