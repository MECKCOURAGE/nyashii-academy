/** How far each softening step spreads the colours, in points of the canvas. */
const SPREADS = [1, 1, 2, 2];

/**
 * Paints the glow around an upright film: the picture's colours, very soft and a little darker,
 * so the film stands out from them. It works on a canvas of a few hundred points which the
 * browser stretches over the frame. A CSS blur of the full-size frame looks the same but is slow
 * to draw while the frame moves with the scroll; reading the points back to average them here is
 * slow too. So the canvas is softened by laying it over itself, half see-through, one step to
 * each side: work the graphics chip does at once.
 */
export function drawGlow(canvas: HTMLCanvasElement, picture: HTMLVideoElement | HTMLImageElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  context.globalAlpha = 1;
  context.drawImage(picture, 0, 0, width, height);

  context.globalAlpha = 0.5;
  for (const by of SPREADS) {
    context.drawImage(canvas, by, 0);
    context.drawImage(canvas, -by, 0);
    context.drawImage(canvas, 0, by);
    context.drawImage(canvas, 0, -by);
  }

  context.globalAlpha = 0.2;
  context.fillStyle = "#2a1b0e"; // espresso
  context.fillRect(0, 0, width, height);
}
