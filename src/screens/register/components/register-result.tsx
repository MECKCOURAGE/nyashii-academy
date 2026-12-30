"use client";

import type { ReactNode } from "react";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";
import BeginnersPrice from "@/components/ui/beginners-price";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FactRows, { type Fact } from "@/components/ui/fact-rows";
import { Badge, Callout } from "@/components/ui/marks";
import { Kicker } from "@/components/ui/section-title";
import { location } from "@/data/home";
import { pricing } from "@/data/pricing";
import { register } from "@/data/register";
import { site } from "@/data/site";
import { useSpots } from "@/hooks/use-spots";
import { formatNaira } from "@/lib/format";

/*
 * What takes the form's place once it has been sent: a short wait while an online payment is
 * confirmed, then the receipt (paid) or the reference to bring to the factory (pending).
 */

/** What the visitor entered that the receipt repeats back. */
export type Registered = { certificateName: string };

export type Paid = Registered & {
  reference: string;
  amount: number;
  /** Was this payment at the discount price? Then it took one of the discounted spots. */
  discounted: boolean;
  /** Discounted spots open once this payment was counted. */
  spotsLeft: number;
};

export type Pending = Registered & { reference: string };

const { fields, paid, pending, processing } = register;

/** The heading of a result. The form moves the keyboard to it when the result appears. */
function ResultTitle({ children }: { children: ReactNode }) {
  return (
    <h2 data-step-focus="" tabIndex={-1} className="heading-5 outline-none">
      {children}
    </h2>
  );
}

/** The buttons under a result. On a narrow phone each takes the full width. */
function Actions({ children, onAgain }: { children: ReactNode; onAgain: () => void }) {
  return (
    <div className="flex flex-wrap gap-2 *:max-[479.98px]:flex-[1_1_100%]">
      {children}
      <Button variant="quiet" onClick={onAgain}>
        {register.again}
      </Button>
    </div>
  );
}

/** An online payment is with the provider: nothing is confirmed, and no spot is taken, yet. */
export function ProcessingCard() {
  return (
    <Card className="grid gap-4" role="status">
      <Kicker>{processing.provider}</Kicker>
      <ResultTitle>{processing.title}</ResultTitle>
      <div aria-hidden="true" className="grid gap-2">
        {["w-full", "w-[70%]", "w-[45%]", "w-[70%]"].map((width, i) => (
          <span key={i} className={`block h-4 animate-pulse-soft rounded-lg bg-tint-3 ${width}`} />
        ))}
      </div>
      {site.sampleData && <p className="caption-2 text-muted">{processing.note}</p>}
    </Card>
  );
}

/** The payment was confirmed. This is the only result that takes a discounted spot. */
export function PaidCard({ result, onAgain }: { result: Paid; onAgain: () => void }) {
  const total = pricing.discount.spots;

  const facts: Fact[] = [
    { label: paid.refLabel, value: result.reference },
    { label: register.certificateLabel, value: result.certificateName },
    { label: fields.classChoice.label, value: fields.classChoice.value },
    {
      label: paid.amount,
      // The receipt keeps the price that was paid, whatever the counter says afterwards.
      value: result.discounted ? (
        <>
          <s className="font-normal opacity-70">
            <span className="sr-only">Full fee </span>
            {formatNaira(pricing.fees.beginners)}
          </s>{" "}
          {formatNaira(result.amount)}
        </>
      ) : (
        formatNaira(result.amount)
      ),
    },
  ];
  if (result.discounted) facts.push({ label: paid.spotsLeft, value: `${result.spotsLeft} of ${total}` });

  return (
    <Card className="grid animate-fade gap-4">
      <Badge>
        <SealCheckIcon size={20} weight="fill" />
        {paid.badge}
      </Badge>
      <ResultTitle>{result.discounted ? paid.title : paid.titleFullFee}</ResultTitle>
      <FactRows facts={facts} />
      <p className="body-3">{paid.email}</p>
      <Actions onAgain={onAgain}>
        <Button href="/">{paid.home}</Button>
      </Actions>
    </Card>
  );
}

/** Registered, to pay at the factory. Nothing has been paid, so the counter has not moved. */
export function PendingCard({ result, onAgain }: { result: Pending; onAgain: () => void }) {
  const { left, total, open } = useSpots();

  const facts: Fact[] = [
    { label: pending.refLabel, value: result.reference },
    { label: register.certificateLabel, value: result.certificateName },
    { label: fields.classChoice.label, value: fields.classChoice.value },
    { label: pending.amount, value: <BeginnersPrice count="none" className="justify-end" /> },
  ];
  if (open) facts.push({ label: pending.spotsLeft, value: `${left} of ${total} ${pending.unchanged}` });

  return (
    <Card className="grid animate-fade gap-4">
      <Badge tone="pending">
        <ClockIcon size={20} />
        {pending.badge}
      </Badge>
      <ResultTitle>{pending.title}</ResultTitle>
      <FactRows facts={facts} />
      <p className="body-3">{pending.text}</p>
      {open && <Callout icon={<InfoIcon size={16} />}>{pending.reminder}</Callout>}
      <Actions onAgain={onAgain}>
        <Button href={site.contact.mapHref} arrow="out">
          {location.mapLabel}
        </Button>
      </Actions>
    </Card>
  );
}
