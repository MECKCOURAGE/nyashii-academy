import { site } from "./site";
import type { Film } from "./types";

/*
 * The two films on the home page. A film's frame takes its shape from `width` and `height`, so when
 * films are swapped those two must be the real size of the file.
 *
 * They are kept in public/videos: compressed copies made for the web, in H.264, which every
 * browser and phone plays, with the first frames at the start of the file so that a film begins
 * before it has fully downloaded. They show Nyashii Leather's own shoes, shop and workshop, not
 * student work.
 */

/** Widescreen (16:9). Under the hero. */
export const mainFilm: Film = {
  src: "/videos/showing-1080.mp4",
  srcSmall: "/videos/showing-720.mp4",
  poster: "/videos/showing-poster.jpg",
  label: "Film: Nyashii Leather loafers, slippers, boots and sandals shown one after another",
  width: 1920,
  height: 1080,
};

/** Upright (9:16). Above the footer. */
export const showingFilm: Film = {
  src: "/videos/main-1080.mp4",
  srcSmall: "/videos/main-720.mp4",
  poster: "/videos/main-poster.jpg",
  label: "Film: Nyashii Leather shoes, the shop, and a maker at work at the bench",
  width: 1080,
  height: 1920,
};

/** The words beside the second film. Every fact is the brief's (the hero's line and the FAQ). */
export const showingText = {
  kicker: site.contact.hub,
  title: "Learn where Nyashii shoes are made",
  text: "Practical, hands-on training, right on the factory floor in Kubwa, Abuja. Every student leaves with a finished project they made themselves.",
};
