import type { ReactNode } from "react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { KeyboardIcon } from "@phosphor-icons/react/dist/ssr/Keyboard";
import { QrCodeIcon } from "@phosphor-icons/react/dist/ssr/QrCode";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { IconTile } from "@/components/ui/marks";
import QrCode from "@/components/ui/qr-code";
import { sampleQr } from "@/data/qr";
import { verify } from "@/data/verify";

const { ways } = verify;

/** One way to check: a picture of what to look for, what it is, and what to do, step by step. */
function Way({
  icon,
  text,
  picture,
  children,
}: {
  icon: ReactNode;
  text: { title: string; intro: string; steps: string[] };
  picture: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="grid h-52 grid-rows-[1fr_auto] justify-items-center rounded-2xl bg-tint-3 px-4 pb-3">
        <div className="self-center">{picture}</div>
        <span className="caption-5 text-leather/80">{ways.example}</span>
      </div>

      <div className="flex items-start gap-3">
        <IconTile tone="white">{icon}</IconTile>
        <div className="grid gap-0.5">
          <h2 className="title-2">{text.title}</h2>
          <p className="body-6 text-muted">{text.intro}</p>
        </div>
      </div>

      <ol className="grid gap-3 border-t border-hairline pt-5">
        {text.steps.map((step, i) => (
          <li key={step} className="body-6 flex items-start gap-3">
            <span
              aria-hidden="true"
              className="caption-3 grid size-6 shrink-0 place-items-center rounded-full bg-leather text-white"
            >
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
      {children}
    </Card>
  );
}

/** The four corners a phone's camera draws around a QR code. */
function Finder() {
  return (
    <span aria-hidden="true" className="absolute -inset-3">
      {[
        "top-0 left-0 rounded-tl-xl border-t-2 border-l-2",
        "top-0 right-0 rounded-tr-xl border-t-2 border-r-2",
        "bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2",
        "right-0 bottom-0 rounded-br-xl border-r-2 border-b-2",
      ].map((corner) => (
        <span key={corner} className={`absolute size-6 border-leather ${corner}`} />
      ))}
    </span>
  );
}

/** A small drawing of a certificate, with the ID picked out. */
function CertificateDrawing() {
  return (
    <div className="grid w-52 justify-items-center gap-2 rounded-xl bg-white px-4 py-4 shadow-[0_12px_28px_-14px_rgb(42_27_14/0.45)]">
      <SealCheckIcon size={24} weight="fill" aria-hidden="true" className="text-tan" />
      <span aria-hidden="true" className="h-1.5 w-28 rounded-full bg-tint-3" />
      <span aria-hidden="true" className="h-1.5 w-20 rounded-full bg-tint-3" />
      <p className="mt-1 grid w-full justify-items-center rounded-lg border border-dashed border-tan bg-tint-1 px-2 py-1.5">
        <span className="caption-5 text-muted">{verify.labels.id}</span>
        <strong className="body-4 whitespace-nowrap">{sampleQr.certificateId}</strong>
      </p>
    </div>
  );
}

/** "OR" between the two cards: a stitched line on each side of it, down the middle or, on phones, across. */
function Or() {
  const line = "flex-1 border-dashed border-tan max-md:border-t md:border-l";
  return (
    <div className="flex items-center gap-3 md:flex-col">
      <span aria-hidden="true" className={line} />
      <span className="button-caps grid size-12 shrink-0 place-items-center rounded-full bg-leather text-white">
        {ways.or}
      </span>
      <span aria-hidden="true" className={line} />
    </div>
  );
}

/**
 * The two ways to check a certificate, side by side with an "or" between them: scan its QR code
 * with a phone, or type its ID into the search below. On phones they follow one another.
 */
export default function VerifyWays() {
  return (
    <div className="grid animate-enter gap-4 [--enter-delay:240ms] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <Way
        icon={<QrCodeIcon size={20} />}
        text={ways.scan}
        picture={
          <div className="relative">
            <Finder />
            <QrCode className="size-26" />
          </div>
        }
      />
      <Or />
      <Way icon={<KeyboardIcon size={20} />} text={ways.type} picture={<CertificateDrawing />}>
        {/* On a phone the search is further down: one press takes them there. */}
        <Button href="#search" variant="secondary" icon={<ArrowDownIcon />} className="md:hidden">
          {ways.goToSearch}
        </Button>
      </Way>
    </div>
  );
}
