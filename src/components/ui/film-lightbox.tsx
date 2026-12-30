"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { SpeakerHighIcon } from "@phosphor-icons/react/dist/ssr/SpeakerHigh";
import { SpeakerSlashIcon } from "@phosphor-icons/react/dist/ssr/SpeakerSlash";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { Film } from "@/data/types";
import FilmControl from "./film-control";

/** Keys that would scroll the page behind. */
const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

/**
 * A film, large, over a dark screen. Mount it to open it. It carries on from `startAt` and closes
 * with its button, the Esc key (or Android's back button), or a tap outside the film; `onClose`
 * is told how far the film had got. The page behind stays exactly where it was.
 *
 * It is the browser's own <dialog>, not its full-screen mode, because an iPhone hands a
 * full-screen video to its own player, without these buttons.
 */
export default function FilmLightbox({
  film,
  src,
  startAt,
  muted,
  onMutedChange,
  onClose,
}: {
  film: Film;
  /** The copy of the film to play, so the one already downloaded is used again. */
  src: string;
  startAt: number;
  muted: boolean;
  onMutedChange: (muted: boolean) => void;
  onClose: (time: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const scrollY = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const el = dialog.current;
    if (!el || el.open) return;
    scrollY.current = window.scrollY;
    el.showModal();
  }, []);

  // Hold the page still: smooth scrolling stops, and wheels, swipes and keys do not reach it.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    lenis?.stop();
    const hold = (event: Event) => {
      // Two fingers may still zoom.
      if (!("touches" in event) || (event as TouchEvent).touches.length < 2) event.preventDefault();
    };
    const holdKeys = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.includes(event.key)) event.preventDefault();
    };
    el.addEventListener("wheel", hold, { passive: false });
    el.addEventListener("touchmove", hold, { passive: false });
    // On the window: after a click, Safari leaves the keyboard on the page, not on the button.
    window.addEventListener("keydown", holdKeys);
    return () => {
      el.removeEventListener("wheel", hold);
      el.removeEventListener("touchmove", hold);
      window.removeEventListener("keydown", holdKeys);
      lenis?.start();
    };
  }, [lenis]);

  function closed() {
    if (Math.abs(window.scrollY - scrollY.current) > 1) {
      window.scrollTo({ top: scrollY.current, behavior: "instant" });
    }
    onClose(video.current?.currentTime ?? startAt);
  }

  function clickOutside(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialog.current?.close();
  }

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <dialog
      ref={dialog}
      aria-label={film.label}
      onClose={closed}
      onClick={clickOutside}
      className="on-dark animate-fade fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden overscroll-contain bg-transparent backdrop:bg-espresso/95 open:grid"
    >
      {/*
       * As large as the screen allows with the whole picture showing. Held upright, a phone keeps
       * a band above and below: room for the close button, and somewhere to tap to close.
       */}
      <div
        className="relative w-[min(100vw-1rem,(100dvh-var(--room))*var(--ratio))] overflow-hidden rounded-2xl bg-espresso [--room:9rem] landscape:[--room:1.5rem]"
        style={{ "--ratio": film.width / film.height, aspectRatio: `${film.width} / ${film.height}` } as CSSProperties}
      >
        <video
          ref={video}
          src={src}
          aria-label={film.label}
          muted={muted}
          autoPlay
          loop
          playsInline
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = startAt;
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPlaying={() => setReady(true)}
          className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ease-weighted ${ready ? "" : "opacity-0"}`}
        />
        <div className="absolute right-4 bottom-4 flex gap-2">
          <FilmControl label={playing ? "Pause the film" : "Play the film"} onClick={togglePlay}>
            {playing ? <PauseIcon size={20} weight="fill" /> : <PlayIcon size={20} weight="fill" />}
          </FilmControl>
          <FilmControl
            label={muted ? "Turn the sound on" : "Turn the sound off"}
            onClick={() => onMutedChange(!muted)}
          >
            {muted ? <SpeakerSlashIcon size={20} /> : <SpeakerHighIcon size={20} />}
          </FilmControl>
        </div>
      </div>

      <div className="absolute top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))]">
        <FilmControl label="Close the film" onClick={() => dialog.current?.close()}>
          <XIcon size={20} weight="bold" />
        </FilmControl>
      </div>
    </dialog>
  );
}
