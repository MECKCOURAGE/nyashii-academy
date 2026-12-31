import { hero } from "@/data/home";
import { heroPhotos } from "@/data/photos";
import HeroActions from "./hero-actions";
import HeroSeal from "./hero-seal";
import HeroStage from "./hero-stage";

/**
 * The top of the home page, on a tinted stage that runs up behind the navigation bar.
 *
 * Three blocks: the words, the call to action, and the picture. On a phone they come in that
 * order with the start date after the picture, so the Register button is on the first screen.
 * From desktop up the words and the call to action share the left half, and the right half is
 * the picture: the team, the workshop and eight shoes that take turns in one frame, each put together from pieces (see
 * hero-stage.tsx). The words and buttons sit above the picture's layer and never move.
 *
 * `data-buybar-start` marks this as the block the phone's sticky Register bar waits to see leave.
 */
export default function HomeHero() {
  return (
    <section
      data-buybar-start=""
      aria-labelledby="hero-title"
      className="relative -mt-(--header-h) bg-tint-3 pt-[calc(var(--header-h)+2rem)] pb-8 lg:pt-[calc(var(--header-h)+3rem)] lg:pb-12"
    >

      <div className="container-site grid grid-cols-1 gap-6 [grid-template-areas:'head'_'btns'_'pic'_'proof'] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-0 lg:[grid-template-areas:'head_pic'_'cta_pic']">
        {/* Above the picture's layer: a piece on its way in passes under the words, never over them. */}
        <div className="relative z-1 grid justify-items-start gap-6 [grid-area:head]">
          {/* The one gradient on the page: the headline's text, left to right in the brand browns. */}
          <h1
            id="hero-title"
            className="display animate-enter bg-linear-to-r from-leather to-sand bg-clip-text py-0.5 text-transparent [--enter-delay:80ms]"
          >
            {hero.lines.map((line) => (
              <span key={line} className="block lg:whitespace-nowrap">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="body-3 animate-enter max-w-[680px] text-muted [--enter-delay:160ms] md:body-7">{hero.sub}</p>
        </div>

        {/* On a phone this wrapper steps aside and its two blocks are placed one by one. */}
        <div className="contents lg:grid lg:justify-items-start lg:gap-6 lg:[grid-area:cta]">
          <HeroActions
            actionsClassName="animate-enter relative z-1 w-full [--enter-delay:240ms] [grid-area:btns] lg:[grid-area:auto]"
            proofClassName="animate-enter relative z-1 justify-self-start [--enter-delay:320ms] [grid-area:proof] lg:[grid-area:auto]"
          />
        </div>

        {/* Narrower than a tablet's screen, and on wide screens set in from the headline: room for the pieces to arrive. */}
        <HeroStage
          photos={heroPhotos}
          className="mx-auto w-full max-w-xl [grid-area:pic] lg:mx-0 lg:max-w-none lg:self-center lg:pl-[10%]"
        >
          {/* The bottom corner: in the team picture there are faces under the top one. */}
          <HeroSeal className="-right-2 -bottom-2 lg:-right-4 lg:-bottom-3" />
        </HeroStage>
      </div>
    </section>
  );
}
