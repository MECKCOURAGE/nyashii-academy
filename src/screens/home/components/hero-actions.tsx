import Button from "@/components/ui/button";
import { hero } from "@/data/home";
import HeroProof from "./hero-proof";

/**
 * The page's call to action: the two buttons, then the start date and the spots left. Used at
 * the top of the home page and, unchanged, in the closing card at the bottom.
 *
 * It renders two blocks side by side in whatever wraps it. The hero gives each a class of its
 * own, because on a phone it places the picture between them.
 */
export default function HeroActions({
  actionsClassName = "",
  proofClassName = "",
}: {
  actionsClassName?: string;
  proofClassName?: string;
}) {
  return (
    <>
      {/* On a narrow phone each button takes the full width. */}
      <div className={`flex flex-wrap items-center gap-3 ${actionsClassName}`}>
        <Button href={hero.primary.href} size="md" className="max-[430px]:flex-[1_1_100%]">
          {hero.primary.label}
        </Button>
        <Button href={hero.secondary.href} variant="quiet" size="md" className="max-[430px]:flex-[1_1_100%]">
          {hero.secondary.label}
        </Button>
      </div>
      <HeroProof className={proofClassName} />
    </>
  );
}
