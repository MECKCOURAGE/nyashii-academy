import * as flags from "country-flag-icons/react/3x2";
import type { CountryCode } from "@/lib/phone";

/** A country's flag. All 250 are in this file, so it is loaded only when the country list opens. */
export default function Flag({ code }: { code: CountryCode }) {
  const Picture = flags[code as keyof typeof flags];
  return Picture ? <Picture className="size-full" /> : null;
}
