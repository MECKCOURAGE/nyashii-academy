"use client";

import { useEffect, useState } from "react";
import BeginnersPrice from "@/components/ui/beginners-price";
import Button from "@/components/ui/button";
import { beginnersClass } from "@/data/classes";
import { REGISTER_HREF } from "@/data/site";

/**
 * Phones only: a bar fixed to the bottom of the screen with the Beginners price and a Register
 * button, so the page's one action is always in reach. It slides in once the hero (which has the
 * same button) has scrolled away, and steps aside again for the footer.
 *
 * It finds the hero by its mark, `data-buybar-start`.
 */
export default function BuyBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const start = document.querySelector("[data-buybar-start]");
    if (!start) return;
    const ends = Array.from(document.querySelectorAll("footer"));

    let startGone = false;
    const endsInView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === start) startGone = !entry.isIntersecting;
        else if (entry.isIntersecting) endsInView.add(entry.target);
        else endsInView.delete(entry.target);
      }
      setShown(startGone && endsInView.size === 0);
    });
    [start, ...ends].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      // Off screen it is out of reach of the keyboard too.
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 bg-white/92 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(101_67_33/0.12)] backdrop-blur-lg transition-[translate,visibility] duration-500 ease-weighted md:hidden ${
        shown ? "visible" : "invisible translate-y-[110%]"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="grid gap-0.5">
          <span className="body-4">{beginnersClass.name}</span>
          <BeginnersPrice count="short" className="caption-1" />
        </p>
        <Button href={REGISTER_HREF} className="shrink-0">
          Register
        </Button>
      </div>
    </div>
  );
}
