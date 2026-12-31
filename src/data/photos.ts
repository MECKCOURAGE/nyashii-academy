import type { Photo } from "./types";

/*
 * Photographs from the Nyashii Leather store (www.nyashii.com), kept in public/images. They show
 * the brand's own shoes and team, not student work, and the captions say so.
 */
export const photos = {
  /** The alumni section, and the picture shown when a page is shared. */
  team: {
    src: "/images/team.jpg",
    alt: "The Nyashii Leather team in black Nyashii t-shirts in front of a painted Nyashii mural",
    caption: "The Nyashii Leather team",
    width: 1280,
    height: 792,
  },
  /* One piece beside each class. */
  slippers: {
    src: "/images/slippers.jpg",
    alt: "A pair of Black Woven Leather Slippers",
    caption: "Black Zaria Leather Palm Slippers from the Nyashii Leather collection",
    width: 800, 
    height: 1200,
  },
  loafers: {
    src: "/images/loafers.jpg",
    alt: "A pair of Black Leather Penny Loafers",
    caption: "Classic Leather Loafers from the Nyashii Leather collection",
    width: 764,
    height: 1057,
  },
  boot: {
    src: "/images/boot.jpg",
    alt: "A Black Leather Combat Boot",
    caption: "Commando Leather Combat Boot from the Nyashii Leather collection",
    width: 800,
    height: 1096,
  },
  shelves: {
    src: "/images/shelves.jpg",
    alt: "Shelves of Leather Sneakers and sandals in several colours",
    caption: "Shoes from Nyashii Leather collection",
    width: 720,
    height: 1280,
  },
} satisfies Record<string, Photo>;

/*
 * The hero's twelve pictures: the team, three from the workshop, then eight shoes, in the order they take their turns (screens/home/components/
 * hero-stage.tsx). Each has the same 4:3 frame, with the
 * shoe in the middle at about the same size, kept in public/images/hero. The slippers were
 * photographed from above, so their picture is turned a quarter turn to lie along the frame.
 *
 * The team fills its photograph from edge to edge, so a 4:3 cut would lose people. Its picture is
 * the whole group, with the painted wall continued a little above their heads.
 *
 * To swap a picture: cut the new photograph to 4 wide by 3 high, put it in that folder, and
 * change its entry here. All must stay the same shape.
 */
export const heroPhotos: Photo[] = [
  {
    src: "/images/hero/team.jpg",
    alt: "The Nyashii Leather team in black Nyashii t-shirts in front of a painted Nyashii mural",
    caption: "The Nyashii Leather team",
    width: 1200,
    height: 900,
  },
  {
    src: "/images/hero/hands.jpg",
    alt: "Two hands pressing brass-studded leather panels into place on a workbench",
    caption: "Each panel worked by hand",
    width: 756,
    height: 567,
  },
  {
    src: "/images/hero/label.jpg",
    alt: "A sewing machine stitching a leather Nyashii label onto brown leather",
    caption: "Stitched with our name",
    width: 756,
    height: 567,
  },
  {
    src: "/images/hero/artisan.jpg",
    alt: "An artisan in a leather Nyashii apron guiding leather through a sewing machine",
    caption: "Sewn by our own artisans",
    width: 816,
    height: 612,
  },
  {
    src: "/images/hero/sole.jpg",
    alt: "A black leather shoe with a buckle, its leather sole stamped with the Nyashii monogram",
    caption: "A Nyashii Leather shoe and its stamped leather sole",
    width: 1136,
    height: 852,
  },
  {
    src: "/images/hero/slippers.jpg",
    alt: "A pair of black woven leather slippers",
    caption: "Black Zaria Leather Palm Slippers from the Nyashii Leather collection",
    width: 1016,
    height: 762,
  },
  {
    src: "/images/hero/sneaker.jpg",
    alt: "A brown and white leather sneaker",
    caption: "Sporty Kicks Leather Sneakers from the Nyashii Leather collection",
    width: 608,
    height: 456,
  },
  {
    src: "/images/hero/boot.jpg",
    alt: "A black leather combat boot",
    caption: "Commando Leather Combat Boot from the Nyashii Leather collection",
    width: 800,
    height: 600,
  },
  {
    src: "/images/hero/olive-mules.jpg",
    alt: "A pair of olive suede mules with brown leather toes and chunky black soles, on a stone block",
    caption: "Olive Suede Mules with Brown Leather toes",
    width: 1152,
    height: 864,
  },
  {
    src: "/images/hero/tan-sandals.jpg",
    alt: "A pair of tan leather sandals with woven straps, side buckles and chunky black soles, on a stone block",
    caption: "Tan Sandals with Woven Straps and a side buckle",
    width: 1152,
    height: 864,
  },
  {
    src: "/images/hero/burgundy-mules.jpg",
    alt: "A pair of burgundy suede mules with hand-stitched flaps and pale crepe soles",
    caption: "Burgundy Suede Mules with a stitched flap",
    width: 1152,
    height: 864,
  },
  {
    src: "/images/hero/black-mules.jpg",
    alt: "A pair of black suede mules with stitched flaps and black soles",
    caption: "Black Suede Mules with a stitched flap",
    width: 1152,
    height: 864,
  },
];
