import type { CSSProperties } from "react";

/*
 * The cut of the hero's frame: six pattern pieces that together make the whole 4:3 picture,
 * rounded corners included. Every picture in the hero is cut the same way (hero-stage.tsx), and
 * the pieces are moved by the rules under "The hero's pictures" in globals.css.
 *
 * Points are percentages of the frame: across, then down. To change the cut, move the points in
 * SHAPES and SEAM_LINES together: neighbouring pieces must share the points along their edge.
 */

type Point = [number, number];

/** How round the frame's corners are, as a share of its width. globals.css uses the same number. */
const R = 5;
/** The same length as a share of the frame's height: the frame is 4 wide and 3 high. */
const RY = (R * 4) / 3;

/* A quarter circle in five points (the cosines of 0, 22.5, 45, 67.5 and 90 degrees), for each corner. */
const C = [1, 0.9239, 0.7071, 0.3827, 0];
const topLeft: Point[] = C.map((_, k) => [R * (1 - C[k]), RY * (1 - C[4 - k])]);
const topRight: Point[] = C.map((_, k) => [100 - R + R * C[4 - k], RY * (1 - C[k])]);
const bottomRight: Point[] = C.map((_, k) => [100 - R + R * C[k], 100 - RY + RY * C[4 - k]]);
const bottomLeft: Point[] = C.map((_, k) => [R * (1 - C[4 - k]), 100 - RY + RY * C[k]]);

/*
 * Three pieces above a seam that runs across the frame, three below. `x`, `y` and `turn` say
 * where a piece waits before it joins the others, and where it goes when the picture breaks
 * apart: so many steps left or right and up or down, turned by so many degrees. `order` is its
 * place in the queue: the pieces set off one after another.
 *
 * The lower pieces travel less far down than the upper ones travel up: under the frame are its
 * caption and controls, and above it there is open space. On wide screens the pieces on the left
 * also take shorter steps than the ones on the right (globals.css), because the headline is there.
 */
const SHAPES: { pts: Point[]; x: number; y: number; turn: number; order: number }[] = [
  { pts: [...topLeft, [36, 0], [30, 52], [0, 46]], x: -14, y: -8, turn: -8, order: 0 },
  { pts: [[36, 0], [62, 0], [66, 45], [48, 49], [30, 52]], x: 1, y: -11, turn: 5, order: 2 },
  { pts: [[62, 0], ...topRight, [100, 38], [74, 43], [66, 45]], x: 13, y: -8, turn: 8, order: 4 },
  { pts: [[0, 46], [30, 52], [48, 49], [40, 100], ...bottomLeft], x: -12, y: 5, turn: 6, order: 3 },
  { pts: [[48, 49], [66, 45], [74, 100], [40, 100]], x: -1, y: 7, turn: -5, order: 5 },
  { pts: [[66, 45], [74, 43], [100, 38], ...bottomRight, [74, 100]], x: 14, y: 5, turn: -8, order: 1 },
];

/* The lines the pieces meet along, for the stitches that show as they lock together. */
const SEAM_LINES: Point[][] = [
  [[0, 46], [30, 52], [48, 49], [66, 45], [74, 43], [100, 38]],
  [[36, 0], [30, 52]],
  [[62, 0], [66, 45]],
  [[48, 49], [40, 100]],
  [[66, 45], [74, 100]],
];

const n = (value: number) => +value.toFixed(3);

export type HeroPiece = {
  /** The piece: only as big as its own outline, cut to shape, with where it flies from. */
  box: CSSProperties;
  /** The whole photograph inside the piece, placed so the right part of it shows. */
  picture: CSSProperties;
};

export const PIECES: HeroPiece[] = SHAPES.map(({ pts, x, y, turn, order }) => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;
  const outline = pts.map(([px, py]) => `${n(((px - left) / width) * 100)}% ${n(((py - top) / height) * 100)}%`);

  return {
    box: {
      left: `${n(left)}%`,
      top: `${n(top)}%`,
      width: `${n(width)}%`,
      height: `${n(height)}%`,
      clipPath: `polygon(${outline.join(",")})`,
      "--i": order,
      "--x": x,
      "--y": y,
      // A step to the left and a step to the right are set apart in globals.css.
      "--step": x < 0 ? "var(--ux-left)" : "var(--ux)",
      "--r": `${turn}deg`,
    } as CSSProperties,
    picture: {
      left: `${n((-left / width) * 100)}%`,
      top: `${n((-top / height) * 100)}%`,
      width: `${n(10000 / width)}%`,
      height: `${n(10000 / height)}%`,
    },
  };
});

/** The seams as one path on a 400 by 300 drawing, so the stitches keep their shape. */
export const SEAMS = SEAM_LINES.map((line) => "M" + line.map(([px, py]) => `${n(px * 4)} ${n(py * 3)}`).join("L")).join("");
