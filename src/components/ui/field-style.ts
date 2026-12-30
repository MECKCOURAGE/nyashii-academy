/* The look the form's controls share, so every field and every list that opens from one match. */

/** The outline and fill of a field: a pill, red when it has an error. */
export const fieldTone = (error?: string) =>
  error ? "border-danger bg-danger-tint" : "border-hairline bg-white hover:border-sand";

/** A text box or dropdown: a pill 48px tall. Everything in a form is written at 14px. */
export const controlCls = (error?: string) =>
  `body-6 min-h-12 w-full rounded-full border px-5 py-3 transition-colors duration-300 ease-weighted placeholder:text-sand ${fieldTone(error)}`;

/** A field made of several parts in one pill. The focus ring goes round all of it. */
export const compositeCls = (error?: string) =>
  `relative flex min-h-12 w-full items-center rounded-full border transition-colors duration-300 ease-weighted has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-(--focus) ${fieldTone(error)}`;

/** The panel that opens from a field: a calendar or a list. */
export const popupCls =
  "rounded-2xl border border-hairline bg-white text-leather shadow-[0_18px_48px_-16px_rgb(42_27_14/0.35)] outline-none transition-[opacity,scale] duration-200 ease-weighted data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0";

/** A line in a list: tinted under the pointer or the arrow keys, leather when it is the chosen one. */
export const optionCls =
  "body-5 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 outline-none select-none data-highlighted:bg-tint-2 data-selected:bg-leather data-selected:text-white";

/** What every control tells the form around it. */
export type ControlProps = {
  id: string;
  error?: string;
  /** Runs when the visitor is done with the control: they moved on, or closed what it opened. */
  onLeave?: () => void;
  "aria-required"?: "true";
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};
