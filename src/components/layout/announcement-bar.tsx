import WhileDiscount from "@/components/ui/while-discount";
import { announcement } from "@/data/site";

/**
 * The strip above the header: when the class starts and, while discounted spots are open, the
 * discount. Scrolls away with the page.
 */
export default function AnnouncementBar() {
  return (
    <p className="on-dark caption-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 bg-leather px-(--gutter) py-2 text-center text-white">
      <span>{announcement.start}</span>
      <WhileDiscount>
        <span aria-hidden="true" className="size-1 rounded-full bg-tan" />
        <span>{announcement.discount}</span>
      </WhileDiscount>
    </p>
  );
}
