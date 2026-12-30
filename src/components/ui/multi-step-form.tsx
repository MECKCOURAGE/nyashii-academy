"use client";

import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import Button from "./button";
import Card from "./card";

export type FormStep = { id: string; title: string; content: ReactNode };

/**
 * A form in steps: where the visitor is along the top, one step at a time under it, and the way
 * back and forward at the bottom. Steps already done can be pressed to go back to them. It goes
 * inside a <form>: the forward button sends it, so the Enter key works too. Adapted from
 * CareTracker's multi-step form.
 */
export default function MultiStepForm({
  steps,
  step,
  onStepChange,
  submitLabel,
  children,
}: {
  steps: FormStep[];
  step: number;
  /** Going back. Going forward is up to the form, once it has checked the step. */
  onStepChange: (step: number) => void;
  /** The forward button on the last step. */
  submitLabel: string;
  /** Shown just above the buttons. */
  children?: ReactNode;
}) {
  const { id, title, content } = steps[step];
  const next = steps[step + 1];

  return (
    <Card className="grid gap-6">
      <ol aria-label="Progress" className="grid auto-cols-fr grid-flow-col">
        {steps.map((s, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={s.id} aria-current={current ? "step" : undefined} className="relative">
              {/* The line from the step before to this one fills in once this one is reached. */}
              {i > 0 && (
                <span aria-hidden="true" className="absolute top-5 right-1/2 h-0.5 w-full -translate-y-1/2 bg-leather/20">
                  <span
                    className={`block h-full origin-left bg-leather transition-transform duration-500 ease-weighted ${i <= step ? "" : "scale-x-0"}`}
                  />
                </span>
              )}
              <button
                type="button"
                disabled={!done}
                onClick={() => onStepChange(i)}
                className="group/step relative z-1 grid w-full justify-items-center gap-1.5 rounded-2xl pb-1 text-center enabled:cursor-pointer"
              >
                <span
                  className={`button-md grid size-10 place-items-center rounded-full border-2 transition-[background-color,border-color,color,box-shadow] duration-300 ease-weighted ${
                    current
                      ? "border-leather bg-leather text-white shadow-[0_0_0_4px_var(--color-tint-3)]"
                      : done
                        ? "border-leather bg-leather text-white group-hover/step:bg-espresso"
                        : "border-tan bg-white text-muted"
                  }`}
                >
                  {done ? <CheckIcon size={18} weight="bold" aria-hidden="true" /> : i + 1}
                </span>
                <span className={current ? "title-4" : "caption-1 text-muted"}>
                  {s.title}
                  {done && <span className="sr-only">, done. Go back to it</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <section key={id} aria-labelledby={`step-${id}`} className="grid animate-fade gap-5 border-t border-hairline pt-6">
        <div className="grid gap-1">
          <p className="caption-2 text-muted">
            Step {step + 1} of {steps.length}
          </p>
          <h2 id={`step-${id}`} data-step-title="" tabIndex={-1} className="heading-6 outline-none">
            {title}
          </h2>
        </div>
        {content}
      </section>

      <div className="grid gap-3 border-t border-hairline pt-5">
        {children}
        <div className="flex flex-col-reverse gap-2 min-[480px]:flex-row min-[480px]:justify-between">
          {step > 0 && (
            <Button variant="secondary" arrow="none" onClick={() => onStepChange(step - 1)}>
              <ArrowLeftIcon size={18} />
              Back
            </Button>
          )}
          <Button type="submit" className="min-[480px]:ml-auto">
            {next ? `Next Step` : submitLabel}
          </Button>
        </div>
      </div>
    </Card>
  );
}
