"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowsOutSimpleIcon } from "@phosphor-icons/react/dist/ssr/ArrowsOutSimple";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { SpeakerHighIcon } from "@phosphor-icons/react/dist/ssr/SpeakerHigh";
import { SpeakerSlashIcon } from "@phosphor-icons/react/dist/ssr/SpeakerSlash";
import type { Film } from "@/data/types";
import { usePageVisible, useReducedMotion } from "@/hooks/use-motion";
import { drawGlow } from "@/lib/film-glow";
import FilmControl from "./film-control";
import FilmLightbox from "./film-lightbox";

/** How far below or above the screen a film starts to download. */
const LOAD_MARGIN = "200px 0px";
/** How often the glow around an upright film takes the film's colours again, in milliseconds. */
const GLOW_MS = 100;

/*
 * Where the frame is clearly wider than an upright film, the film's sides melt into the glow
 * instead of ending in a hard line.
 */
const meltCls =
  "[@container(min-aspect-ratio:3/4)]:mask-[linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]";

/** Phones get the smaller copy, if there is one. */
const fileFor = (film: Film) => (film.srcSmall && window.innerWidth < 768 ? film.srcSmall : film.src);

/** Gives the film its file, once. */
function load(v: HTMLVideoElement, film: Film) {
  if (v.hasAttribute("src")) return;
  v.preload = "auto";
  v.src = fileFor(film);
}

/**
 * Plays the film. Browsers refuse to start a film with sound before the visitor has used the page:
 * `onRefused` is told, so the film can start silent. (A play cut short by a pause is not a refusal.)
 */
function play(v: HTMLVideoElement, film: Film, onRefused: () => void) {
  load(v, film);
  v.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "NotAllowedError") onRefused();
  });
}

/**
 * A film that plays by itself, on a loop, in its place on the page, with a button to pause it, one
 * for the sound, and one that opens it large (film-lightbox.tsx). It starts with sound where the
 * browser allows that, and silent where it does not.
 *
 * Nothing is downloaded until the film is nearly on screen, and it plays only while it is on
 * screen in the tab being looked at. A visitor who pauses it is not overruled when they scroll
 * back. With reduced motion on it neither downloads nor starts until they press play: it is a
 * still picture with a play button in the middle. The poster shows until the first frame is ready.
 *
 * The whole picture shows, never cropped, unless `cover` is set: then the film fills its frame, and
 * where the frame is lower than the film the top is cut (the shoes stand at the bottom). Give the frame its size with `className`.
 * With `coverOnPhones` it fills its frame below 768px only, cut evenly above and below. Where
 * the frame is wider than the film, `glow` fills the sides with the film's own colours, blurred.
 */
export default function VideoPlayer({
  film,
  sizes,
  glow = false,
  cover = false,
  coverOnPhones = false,
  className = "",
}: {
  film: Film;
  /** How wide the film is drawn, for the poster (as on next/image). */
  sizes: string;
  glow?: boolean;
  /** Fill the frame, cutting the top of the film where the frame is lower. */
  cover?: boolean;
  /** The same below 768px only, keeping the middle of the film. */
  coverOnPhones?: boolean;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  /** What the visitor last asked for with the button. Until then, the film decides for itself. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  /** Open large: which copy of the film, and where it had got to. */
  const [large, setLarge] = useState<{ src: string; time: number } | null>(null);
  const pauseButton = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisible();

  const fitCls = cover
    ? "object-cover object-bottom"
    : `object-contain ${coverOnPhones ? "max-md:object-cover" : ""}`;
  const wanted = choice ?? !reducedMotion;
  const shouldPlay = wanted && inView && pageVisible && !large;

  /** If even this is refused (a phone saving power), the play button is there. */
  function playSilent(v: HTMLVideoElement) {
    v.muted = true;
    setMuted(true);
    v.play().catch(() => {});
  }

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const nearby = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: LOAD_MARGIN });
    const onScreen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.01 });
    nearby.observe(el);
    onScreen.observe(el);
    return () => {
      nearby.disconnect();
      onScreen.disconnect();
    };
  }, []);

  useEffect(() => {
    if (near && wanted && video.current) load(video.current, film);
  }, [near, wanted, film]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!shouldPlay) {
      v.pause();
      return;
    }
    let live = true;
    play(v, film, () => {
      if (live) playSilent(v);
    });
    return () => {
      live = false;
    };
  }, [shouldPlay, film]);

  // The glow follows the film while it plays. It is hidden, and so not drawn, where the film fills
  // the frame from side to side, as on a phone.
  useEffect(() => {
    if (!glow || !playing) return;
    const timer = window.setInterval(() => {
      const v = video.current;
      const c = canvas.current;
      if (!v || !c || v.readyState < 2 || c.clientWidth === 0) return;
      drawGlow(c, v);
    }, GLOW_MS);
    return () => window.clearInterval(timer);
  }, [glow, playing]);

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    setChoice(v.paused);
    if (v.paused) play(v, film, () => playSilent(v));
    else v.pause();
  }

  function enlarge() {
    const v = video.current;
    if (v) setLarge({ src: v.getAttribute("src") ?? fileFor(film), time: v.currentTime });
  }

  /** Back in its place on the page, the film carries on from where it was when it was large. */
  function shrink(time: number) {
    const v = video.current;
    if (v?.hasAttribute("src")) v.currentTime = time;
    setLarge(null);
  }

  return (
    <>
      <div ref={frame} className={`on-dark relative isolate overflow-hidden bg-espresso ${glow ? "@container-size" : ""} ${className}`}>
        {glow && (
          <canvas
            ref={canvas}
            aria-hidden="true"
            width={32}
            height={20}
            className="absolute inset-0 -z-1 size-full [@container(max-aspect-ratio:3/5)]:hidden"
          />
        )}

        <div
          className={`relative mx-auto h-full max-w-full ${glow ? meltCls : ""} ${coverOnPhones ? "max-md:w-full" : ""}`}
          style={cover ? undefined : { aspectRatio: `${film.width} / ${film.height}` }}
        >
          <Image
            src={film.poster}
            alt=""
            fill
            sizes={sizes}
            // Until the film plays, the glow takes the poster's colours.
            onLoad={(e) => {
              if (canvas.current) drawGlow(canvas.current, e.currentTarget);
            }}
            className={fitCls}
          />
          <video
            ref={video}
            aria-label={film.label}
            width={film.width}
            height={film.height}
            muted={muted}
            loop
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onPlaying={() => setStarted(true)}
            className={`absolute inset-0 size-full ${fitCls} transition-opacity duration-500 ease-weighted ${started ? "" : "opacity-0"}`}
          />
        </div>

        {reducedMotion && !playing && (
          <div className="absolute inset-0 grid place-items-center">
            <FilmControl
              label="Play the film"
              className="h-20! w-20"
              onClick={() => {
                togglePlay();
                // This button goes away now: hand the keyboard to the pause button.
                pauseButton.current?.querySelector("button")?.focus({ preventScroll: true });
              }}
            >
              <PlayIcon size={32} weight="fill" />
            </FilmControl>
          </div>
        )}

        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
          <FilmControl label="Enlarge the film" onClick={enlarge} className="w-12 md:w-auto md:px-5">
            <ArrowsOutSimpleIcon size={20} />
          </FilmControl>
        </div>

        <div ref={pauseButton} className="absolute right-4 bottom-4 flex gap-2 md:right-6 md:bottom-6">
          <FilmControl label={playing ? "Pause the film" : "Play the film"} onClick={togglePlay}>
            {playing ? <PauseIcon size={20} weight="fill" /> : <PlayIcon size={20} weight="fill" />}
          </FilmControl>
          <FilmControl label={muted ? "Turn the sound on" : "Turn the sound off"} onClick={() => setMuted(!muted)}>
            {muted ? <SpeakerSlashIcon size={20} /> : <SpeakerHighIcon size={20} />}
          </FilmControl>
        </div>
      </div>

      {large && (
        <FilmLightbox
          film={film}
          src={large.src}
          startAt={large.time}
          muted={muted}
          onMutedChange={setMuted}
          onClose={shrink}
        />
      )}
    </>
  );
}
