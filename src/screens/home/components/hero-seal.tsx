"use client";

import { announcement, site } from "@/data/site";
import { useSpots } from "@/hooks/use-spots";

/** Around the seal once every discounted spot is taken: facts about the class, from the brief. */
const RING_AFTER_DISCOUNT = "Beginners Class · 5 Weeks · 3 Days a Week";

/**
 * The start date pressed onto the corner of the hero's frame as a round seal, with a line of
 * small capitals turning slowly around it: the discount while spots are open, the class's
 * length afterwards.
 *
 * It is stamped in once, as the first picture becomes whole (`animate-stamp`), and stays while
 * the pictures take their turns under it. `className` says where on the frame it sits.
 */
export default function HeroSeal({ className = "" }: { className?: string }) {
  const { open } = useSpots();
  const ring = open ? announcement.discount : RING_AFTER_DISCOUNT;

  return (
    <div
      role="img"
      aria-label={`${announcement.start}. ${ring}.`}
      className={`animate-stamp absolute z-4 grid size-26 -rotate-8 place-items-center rounded-full bg-leather text-white shadow-[0_8px_24px_rgb(101_67_33/0.24)] md:size-37 ${className}`}
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" className="animate-turn absolute inset-0 size-full">
        <defs>
          <path id="seal-path" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
        </defs>
        {/* `textLength` spreads the words evenly around the whole circle, however long they are. */}
        <text className="fill-tan text-[13.5px] font-semibold tracking-[0.08em] uppercase">
          <textPath href="#seal-path" textLength="494" lengthAdjust="spacing">
            {ring} ·
          </textPath>
        </text>
      </svg>

      <span aria-hidden="true" className="grid justify-items-center text-center">
        <span className="text-[0.625rem] leading-none font-semibold tracking-[0.08em] text-tan uppercase md:text-xs md:leading-none">
          Starts
        </span>
        <span className="text-[1.0625rem] leading-[1.35] font-semibold tracking-[-0.01em] md:text-2xl md:leading-[1.35]">
          {site.start.dayMonth}
        </span>
        <span className="text-[0.625rem] leading-none font-semibold tracking-[0.08em] text-tan uppercase md:text-xs md:leading-none">
          {site.start.year}
        </span>
      </span>
    </div>
  );
}
