"use client";

import type { ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { popupCls } from "./field-style";

/*
 * The parts every field is made of, in CareTracker's order: the label with a red star when it is
 * required, an info button beside it, the control, and under it a hint. When something is wrong
 * the error takes the hint's place, so the fields below do not move.
 */

export type FieldText = {
  label: string;
  /** Why it is asked, or how it is used: behind the small "i" beside the label. */
  info?: string;
  /** How to fill it in, under the control. */
  hint?: string;
  error?: string;
};

const hintId = (id: string) => `${id}-hint`;
const errorId = (id: string) => `${id}-error`;

/** What ties a control to its hint or its error for screen readers. */
export const describe = (id: string, { hint, error }: Pick<FieldText, "hint" | "error">) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? errorId(id) : hint ? hintId(id) : undefined,
});

/** The "i" beside a label. It opens on hover, and on a tap or a key press where there is no pointer. */
function FieldInfo({ label, children }: { label: string; children: string }) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={150}
        aria-label={`More information about ${label}`}
        className="relative -my-1 grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-300 ease-weighted after:absolute after:-inset-1.5 hover:bg-tint-3 hover:text-leather"
      >
        <InfoIcon size={14} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top" sideOffset={6} collisionPadding={12} className="z-60 outline-none">
          <Popover.Popup initialFocus={false} className={`caption-1 max-w-64 px-4 py-3 ${popupCls}`}>
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-danger">
      *
    </span>
  );
}

/** The line under a control: what is wrong with it, or else how to fill it in. */
export function FieldNote({ id, hint, error }: { id: string } & Pick<FieldText, "hint" | "error">) {
  return (
    <div className="caption-2 min-h-5 ml-1">
      {error ? (
        <p id={errorId(id)} className="flex items-start gap-1 text-danger ">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId(id)} className="text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** One control with everything around it. `id` is the control's own id. */
export function Field({ id, label, info, hint, error, children }: FieldText & { id: string; children: ReactNode }) {
  return (
    <div data-field={id} className="grid min-w-0 content-start gap-1.5">
      <div className="flex min-h-6 items-center gap-1">
        <label id={`${id}-label`} htmlFor={id} className="title-4 ml-1">
          {label}
          <RequiredMark />
        </label>
        <p className="-ml-2">{info && <FieldInfo label={label}>{info}</FieldInfo>}</p>
      </div>
      {children}
      <FieldNote id={id} hint={hint} error={error} />
    </div>
  );
}

/** The same for a question answered with several controls (radio buttons). */
export function FieldGroup({ id, label, info, hint, error, children }: FieldText & { id: string; children: ReactNode }) {
  return (
    <div
      data-field={id}
      role="radiogroup"
      aria-required="true"
      aria-labelledby={`${id}-label`}
      {...describe(id, { hint, error })}
      className="grid min-w-0 content-start gap-1.5"
    >
      <div className="flex min-h-6 items-center gap-1">
        <span id={`${id}-label`} className="title-4">
          {label}
          <RequiredMark />
        </span>
        {info && <FieldInfo label={label}>{info}</FieldInfo>}
      </div>
      {children}
      <FieldNote id={id} hint={hint} error={error} />
    </div>
  );
}
