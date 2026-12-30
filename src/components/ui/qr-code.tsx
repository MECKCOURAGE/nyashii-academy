import { sampleQr } from "@/data/qr";

/** The example QR code on the Verify page, drawn in the leather brown on white. */
export default function QrCode({ className = "" }: { className?: string }) {
  const { size, path, certificateId } = sampleQr;
  // Two units of white around the code, which scanners need to find its edges.
  const quiet = 2;

  return (
    <svg
      viewBox={`${-quiet} ${-quiet} ${size + quiet * 2} ${size + quiet * 2}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Sample QR code for certificate ${certificateId}`}
      className={`shrink-0 rounded-lg bg-white text-leather ${className}`}
    >
      <path fill="currentColor" d={path} />
    </svg>
  );
}
