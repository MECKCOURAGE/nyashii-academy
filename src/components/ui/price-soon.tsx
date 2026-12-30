import { TagIcon } from "@phosphor-icons/react/dist/ssr/Tag";
import { pricing } from "@/data/pricing";

/**
 * "Price coming soon", as a stitched leather label: a tan band with a line of stitches just inside
 * its edge. `small` is the plain version for a class's tab, where the label would not fit.
 */
export default function PriceSoon({ small = false }: { small?: boolean }) {
  if (small) {
    return (
      <span className="inline-flex items-center gap-1">
        <TagIcon size={13} weight="fill" aria-hidden="true" className="shrink-0 text-sand" />
        {pricing.notSet}
      </span>
    );
  }
  return (
    <span className="body-4 inline-flex items-center gap-2 rounded-full bg-tint-3 py-2 pr-4.5 pl-3.5 whitespace-nowrap text-leather outline-1 -outline-offset-4 outline-sand outline-dashed">
      <TagIcon size={18} weight="fill" aria-hidden="true" className="shrink-0" />
      {pricing.notSet}
    </span>
  );
}
