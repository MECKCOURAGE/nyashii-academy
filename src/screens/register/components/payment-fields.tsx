"use client";

import type { ReactNode } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { StorefrontIcon } from "@phosphor-icons/react/dist/ssr/Storefront";
import BeginnersPrice from "@/components/ui/beginners-price";
import { FieldGroup, FieldNote, describe } from "@/components/ui/field";
import { Callout, IconTile } from "@/components/ui/marks";
import SpotsLeft from "@/components/ui/spots-left";
import WhileDiscount from "@/components/ui/while-discount";
import { register } from "@/data/register";
import { POLICY_HREF } from "@/data/site";
import { useField } from "./form-fields";

export type PayMethod = "online" | "factory";

const { payment } = register;

const methods: { value: PayMethod; icon: ReactNode }[] = [
  { value: "online", icon: <CreditCardIcon size={20} /> },
  { value: "factory", icon: <StorefrontIcon size={20} /> },
];

/**
 * How to pay: two large options (online, or at the factory), then what follows from the choice.
 * Paystack's own page asks for card, transfer or USSD. Paying at the factory reminds the visitor
 * that the discount is only locked by a confirmed payment. Under both is the amount, with the live
 * discount, and the agreement to tick. The choice switches at once: no fade, so it feels immediate.
 */
export default function PaymentFields() {
  const payMethod = useField("payMethod");
  const consent = useField("consent");
  const method = payMethod.value as PayMethod;

  return (
    <div className="grid gap-4">
      <FieldGroup id="payMethod" label={payment.methodLabel} error={payMethod.error}>
        <div className="grid gap-2 sm:grid-cols-2">
          {methods.map(({ value, icon }) => {
            const on = value === method;
            return (
              <label key={value} className="relative block cursor-pointer">
                <input
                  type="radio"
                  name="payMethod"
                  value={value}
                  checked={on}
                  onChange={() => payMethod.change(value)}
                  className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                />
                <span
                  className={`flex h-full items-start gap-2 rounded-2xl border p-4 transition-[scale] duration-150 ease-weighted peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus) peer-active:scale-[0.98] ${
                    on ? "border-leather bg-tint-3/70" : "border-hairline bg-white hover:bg-tint-3/40"
                  }`}
                >
                  <IconTile tone={on ? "white" : "tint"}>{icon}</IconTile>
                  <span className="grid flex-1 gap-0.5">
                    <strong className="body-4">{payment[value].label}</strong>
                    <span className="caption-2 text-muted">{payment[value].detail}</span>
                  </span>
                  <CheckCircleIcon
                    size={24}
                    weight="fill"
                    aria-hidden="true"
                    className={`shrink-0 ${on ? "" : "opacity-0"}`}
                  />
                </span>
              </label>
            );
          })}
        </div>
      </FieldGroup>

      {method === "factory" && (
        <WhileDiscount>
          <Callout icon={<InfoIcon size={16} />}>{payment.factory.reminder}</Callout>
        </WhileDiscount>
      )}

      {/* The amount: the full fee crossed out beside the discount price while spots are open. */}
      <div className="grid gap-1 rounded-2xl bg-white px-4 py-3">
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="caption-2 text-muted">{payment.amountLabel[method]}</span>
          <BeginnersPrice count="none" className="heading-6 justify-end" />
        </p>
        <WhileDiscount>
          <p className="caption-2 text-right text-muted">
            <SpotsLeft />
          </p>
        </WhileDiscount>
      </div>

      {/* The link sits beside the box's label, not in it: pressing it opens the page and ticks nothing. */}
      <div data-field="consent" className="grid gap-1.5">
        <div className="flex items-start gap-3">
          <span className="relative grid size-6 shrink-0 place-items-center">
            <input
              id="consent"
              type="checkbox"
              name="consent"
              checked={consent.value}
              onChange={(event) => consent.change(event.target.checked)}
              aria-required="true"
              aria-labelledby="consent-text"
              className="peer absolute -inset-2.5 z-1 cursor-pointer opacity-0"
              {...describe("consent", { error: consent.error })}
            />
            <span
              aria-hidden="true"
              className={`grid size-6 place-items-center rounded-md border bg-white text-white transition-colors duration-300 ease-weighted peer-checked:border-leather peer-checked:bg-leather peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus) ${
                consent.error ? "border-danger" : "border-sand"
              }`}
            >
              <CheckIcon size={16} weight="bold" />
            </span>
          </span>
          <p id="consent-text" className="body-6">
            <label htmlFor="consent" className="cursor-pointer">
              {register.consent.before}
            </label>{" "}
            {/* A new tab, so the form stays as it is in this one. */}
            <a
              href={POLICY_HREF}
              target="_blank"
              rel="noopener"
              className="rounded-sm font-semibold underline decoration-sand underline-offset-4 transition-colors duration-300 ease-weighted hover:bg-tint-3 hover:decoration-leather"
            >
              {register.consent.link}
              <span className="sr-only"> {register.consent.newTab}</span>
            </a>
            <label htmlFor="consent" className="cursor-pointer">
              <span aria-hidden="true" className="ml-0.5 text-danger">
                *
              </span>
            </label>
          </p>
        </div>
        <FieldNote id="consent" error={consent.error} />
      </div>
    </div>
  );
}
