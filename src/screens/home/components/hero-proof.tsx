"use client";

import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import SpotsLeft, { SpotsDots } from "@/components/ui/spots-left";
import { site } from "@/data/site";
import { useSpots } from "@/hooks/use-spots";

/**
 * The two facts under the hero's buttons, in a white box: when the class starts, and how many
 * discounted spots are left (with a mark for each). The second goes once every spot is taken.
 */
export default function HeroProof({ className = "" }: { className?: string }) {
  const { open } = useSpots();

  return (
    <ul
      className={`flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl border border-hairline bg-white px-5 py-3 ${className}`}
    >
      <li className="flex items-center gap-2">
        <CalendarCheckIcon size={20} className="shrink-0 text-accent" />
        <span className="caption-1">Starts {site.start.long}</span>
      </li>
      {open && (
        <li className="flex items-center gap-2">
          <SpotsDots inline className="shrink-0" />
          <SpotsLeft className="caption-1" />
        </li>
      )}
    </ul>
  );
}
