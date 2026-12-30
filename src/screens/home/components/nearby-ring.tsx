import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { location } from "@/data/home";

/** Where each area's pill sits on the ring, in the order of `location.areas`. Not a map: only a ring. */
const SPOTS = [
  { left: "25%", top: "20%" },
  { left: "75%", top: "20%" },
  { left: "15.5%", top: "57%" },
  { left: "84.5%", top: "57%" },
  { left: "50%", top: "92%" },
];

/**
 * The areas about ten minutes away, as pills on a stitched ring around the factory. The ring is a
 * drawing, not a map: it says "all about as far", not in which direction.
 */
export default function NearbyRing() {
  return (
    <div className="relative mx-auto aspect-6/5 w-full max-w-[440px]">
      <svg viewBox="0 0 600 500" aria-hidden="true" focusable="false" className="absolute inset-0 size-full fill-none">
        <circle cx="300" cy="250" r="210" className="fill-white/5 stroke-tan [stroke-dasharray:12_10] [stroke-linecap:round] [stroke-width:3]" />
        <circle cx="300" cy="250" r="120" className="fill-white/6 stroke-white/15 [stroke-width:1.5]" />
      </svg>

      <div aria-hidden="true" className="absolute top-1/2 left-1/2 grid -translate-1/2 justify-items-center gap-1.5">
        <span className="grid size-12 place-items-center rounded-full bg-tan text-espresso sm:size-16">
          <MapPinIcon size={28} weight="fill" />
        </span>
        <span className="body-4">{location.here}</span>
      </div>

      <ul>
        {location.areas.map((area, i) => (
          <li
            key={area}
            style={SPOTS[i]}
            className="body-4 absolute -translate-1/2 rounded-full bg-white px-3 py-1.5 whitespace-nowrap text-leather shadow-[0_6px_16px_rgb(42_27_14/0.3)] sm:px-4 sm:py-2"
          >
            {area}
          </li>
        ))}
      </ul>
    </div>
  );
}
