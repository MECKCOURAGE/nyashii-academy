"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import type { Photo } from "@/data/types";
import { usePageVisible, useReducedMotion } from "@/hooks/use-motion";
import { PIECES, SEAMS } from "./hero-pieces";

/*
 * TIMING, in milliseconds. HOLD_MS is how long a picture stays whole: change it to make the
 * pictures turn sooner or later. The others say how long the animations in globals.css take
 * ("The hero's pictures"): if one of those changes, change its number here too.
 */
const HOLD_MS = 3000;
/** Coming together: the last piece lands after 780ms of travel, 5 × 44ms behind the first. */
const ASSEMBLE_MS = 1000;
/** Breaking apart: the last piece is gone after 420ms, 5 × 16ms behind the first. */
const BREAK_MS = 500;
/** The next picture starts arriving this long before the last one has gone, so the frame is never empty. */
const OVERLAP_MS = 320;
/** With reduced motion there are no pieces: one picture fades out as the next fades in. */
const FADE_MS = 600;

/* How wide the frame is drawn, so the browser fetches a picture of the right size. */
const SIZES = "(min-width: 1536px) 640px, (min-width: 1024px) 44vw, (min-width: 640px) 576px, 100vw";

/**
 * The hero's picture: the team, the workshop, then shoes, taking turns in one frame.
 *
 * A picture arrives as six loose pieces that come together (about a second), stays whole for
 * three seconds, then breaks apart while the next one arrives, round and round. The frame sits
 * beside the headline and buttons and never moves them.
 *
 * The turns stop while the tab is in the background, while the frame is off screen, while the
 * keyboard is on the controls, and when the visitor presses pause. The marks underneath choose a
 * picture by hand, which also pauses. Visitors who ask their device for reduced motion get a
 * plain fade from one picture to the next.
 *
 * Every picture is fetched as the page opens, and a turn waits for its picture if it is still on
 * the way, so the frame never shows a blank. `children` is drawn over the frame (the date seal).
 */
export default function HeroStage({
  photos,
  className = "",
  children,
}: {
  photos: Photo[];
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pictures = useRef<(HTMLImageElement | null)[]>([]);
  /** The picture in the frame, or on its way in. */
  const [active, setActive] = useState(0);
  /**
   * A change under way: `from` is breaking apart, `to` is next. `then` is a picture chosen by hand
   * while that was happening: it follows as soon as this change is over.
   */
  const [change, setChange] = useState<{ from: number; to: number; then?: number } | null>(null);
  /** Has the picture in the frame finished coming together? */
  const [formed, setFormed] = useState(false);
  const [auto, setAuto] = useState(true);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisible();

  const playing = auto && !focused && inView && pageVisible;
  /** The picture the caption and the marks speak for: the one arriving, as soon as a change starts. */
  const shown = change?.then ?? change?.to ?? active;
  const changeFrom = change?.from;
  const changeTo = change?.to;

  // Off screen there is nobody to show the change to.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Get every picture ready to draw ahead of its turn.
  useEffect(() => {
    for (const picture of pictures.current) picture?.decode?.().catch(() => {});
  }, []);

  // A picture has just started to arrive (the first one, as the page opens): note when it is whole.
  // The whole photograph's own animation ends at that moment, so wait for that where the browser
  // can tell us: the first picture may have been arriving for a while before this code started.
  useEffect(() => {
    let live = true;
    const whole = () => {
      if (live) setFormed(true);
    };
    const arriving = pictures.current[active]?.getAnimations?.()[0];
    const timer = arriving ? undefined : window.setTimeout(whole, reducedMotion ? FADE_MS : ASSEMBLE_MS);
    // A picture sent away before it was whole has its animation dropped: nothing to note then.
    arriving?.finished.then(whole, () => {});
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [active, reducedMotion]);

  // A change: the old picture breaks apart, and a moment before it has gone the next arrives.
  useEffect(() => {
    if (changeFrom === undefined || changeTo === undefined) return;
    const arrive = window.setTimeout(() => setActive(changeTo), reducedMotion ? 0 : BREAK_MS - OVERLAP_MS);
    const done = window.setTimeout(
      () =>
        setChange((now) =>
          now?.then !== undefined && now.then !== now.to ? { from: now.to, to: now.then } : null,
        ),
      reducedMotion ? FADE_MS : BREAK_MS,
    );
    return () => {
      window.clearTimeout(arrive);
      window.clearTimeout(done);
    };
  }, [changeFrom, changeTo, reducedMotion]);

  // A turn: once the picture is whole, hold it, then change to the next. Any pause starts the
  // hold again. If the next picture has not finished loading, look again shortly.
  useEffect(() => {
    if (!playing || !formed || change) return;
    const next = (active + 1) % photos.length;
    let timer = window.setTimeout(function turn() {
      const picture = pictures.current[next];
      if (picture && picture.complete && picture.naturalWidth > 0) {
        setFormed(false);
        setChange({ from: active, to: next });
      } else {
        timer = window.setTimeout(turn, 250);
      }
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [playing, formed, change, active, photos.length]);

  /** A mark was pressed: show that picture and stop turning. */
  function choose(i: number) {
    setAuto(false);
    if (i === shown) return;
    if (change) {
      setChange({ ...change, then: i });
      return;
    }
    setFormed(false);
    setChange({ from: active, to: i });
  }

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label="Pictures from Nyashii Leather"
      className={`grid gap-2 ${className}`}
      // Keyboard focus only: a button that was clicked keeps focus, and must not stop the turns for good.
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      {/*
        The frame. Everything in it is placed by percentages of it, so it can be any size. It is a
        layer of its own (`isolate`), below the hero's words and buttons whatever its pieces do.
      */}
      <div data-hero-frame="" aria-live={playing ? "off" : "polite"} className="relative isolate aspect-4/3">
        {/* The empty frame, seen between pictures and while the first one is on its way. */}
        <div data-hero-back="" aria-hidden="true" className="absolute inset-0 bg-tint-3" />

        {photos.map((photo, i) => {
          const state = i === change?.from ? "out" : i === active ? "in" : "idle";
          return (
            <div
              key={photo.src}
              data-hero-slide=""
              data-state={state}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${photos.length}`}
              aria-hidden={state !== "in"}
              // A picture is only looked at: a piece passing over the controls must not catch a click meant for them.
              className="pointer-events-none absolute inset-0"
            >
              {/* The whole photograph: it takes over from the pieces once they have met. */}
              <Image
                ref={(el) => {
                  pictures.current[i] = el;
                }}
                data-hero-base=""
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes={SIZES}
                // The first picture is the largest thing on the first screen: fetched ahead of everything else.
                preload={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                // The others are fetched straight away too, behind everything else, so each is ready for its turn.
                loading="eager"
                decoding="sync"
                className="absolute inset-0 size-full object-cover"
              />
              <span data-hero-pieces="" aria-hidden="true" className="absolute inset-0 block">
                {PIECES.map((piece, p) => (
                  <span key={p} data-hero-piece="" style={piece.box} className="absolute block">
                    <Image
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      sizes={SIZES}
                      loading="eager"
                      decoding="sync"
                      style={piece.picture}
                      className="absolute max-w-none"
                    />
                  </span>
                ))}
              </span>
            </div>
          );
        })}

        {/* Stitches along the seams, for a moment, as the pieces lock together. */}
        <svg
          data-hero-seams=""
          data-on={formed && !change}
          viewBox="0 0 400 300"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 z-3 size-full fill-none stroke-paper [stroke-dasharray:5_4.5] [stroke-linecap:round] [stroke-width:1.2]"
        >
          {/* A dark line just under the thread, so it also shows on a pale background. */}
          <path d={SEAMS} transform="translate(0.4 1)" className="stroke-espresso/50" />
          <path d={SEAMS} />
        </svg>

        {children}
      </div>

      {/* Above the pictures' layer, so a piece on its way in passes under the caption and the controls. */}
      <div className="@container relative z-1 grid justify-items-center">
        {/*
          Every caption sits in the same space, so nothing moves when the words change. Each stays on
          one line: 30.4 is the longest caption's width in letters' heights, so on a narrow phone the
          words shrink just enough. A longer caption needs a larger number.
        */}
        <p
          aria-hidden="true"
          className="caption-5 grid pt-2 text-center text-[min(0.75rem,calc(100cqw/30.4))] tracking-tight whitespace-nowrap text-muted"
        >
          {photos.map((photo, i) => (
            <span
              key={photo.src}
              className={`col-start-1 row-start-1 transition-opacity duration-500 ease-weighted ${i === shown ? "" : "opacity-0"}`}
            >
              {photo.caption}
            </span>
          ))}
        </p>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            aria-label={auto ? "Pause the pictures" : "Play the pictures"}
            onClick={() => setAuto(!auto)}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-leather transition-[background-color,scale] duration-300 ease-weighted hover:bg-tint-3 active:scale-[0.94]"
          >
            {auto ? <PauseIcon size={16} weight="fill" /> : <PlayIcon size={16} weight="fill" />}
          </button>

          {/* One mark per picture: a short bar for the one showing, a dot for each of the others. On narrow phones they share the width beside the button. */}
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show picture ${i + 1} of ${photos.length}: ${photo.caption}`}
              aria-pressed={i === shown}
              onClick={() => choose(i)}
              style={{ width: `min(1.5rem, calc((100cqw - 2.75rem) / ${photos.length}))` }}
              className="group/mark grid h-11 cursor-pointer place-items-center rounded-full"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ease-weighted ${
                  i === shown ? "w-4.5 bg-leather" : "w-1.5 bg-leather/30 group-hover/mark:bg-leather/60"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
