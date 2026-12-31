"use client";

import { useState } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { controlCls, optionCls, popupCls, type ControlProps } from "./field-style";

/** A dropdown for a long list, with a box at the top to search it: the form's country and state. */
export default function SearchSelect({
  id,
  options,
  value,
  onValueChange,
  onLeave,
  placeholder,
  searchLabel,
  disabled,
  error,
  ...aria
}: ControlProps & {
  options: string[];
  value: string;
  onValueChange: (value: string) => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** What the search box says, e.g. "Search country". */
  searchLabel: string;
  disabled?: boolean;
  "aria-labelledby"?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Combobox.Root
      items={options}
      value={value || null}
      onValueChange={(next) => next && onValueChange(next)}
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onLeave?.();
      }}
      disabled={disabled}
    >
      <Combobox.Trigger
        id={id}
        onBlur={() => !open && onLeave?.()}
        className={`flex cursor-pointer items-center justify-between gap-2 text-left disabled:cursor-wait ${controlCls(error)}`}
        {...aria}
      >
        <span className={`min-w-0 truncate ${value ? "" : "text-sand"}`}>{value || placeholder}</span>
        <CaretDownIcon size={18} aria-hidden="true" className="shrink-0" />
      </Combobox.Trigger>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} align="start" collisionPadding={8} className="z-60 outline-none">
          <Combobox.Popup
            aria-label={searchLabel}
            className={`flex max-h-[min(22rem,var(--available-height))] w-(--anchor-width) flex-col overflow-hidden ${popupCls}`}
          >
            <div className="border-b border-hairline p-2">
              <Combobox.Input
                aria-label={searchLabel}
                placeholder={searchLabel}
                className="body-6 min-h-11 w-full rounded-full border border-hairline bg-tint-1 px-4 placeholder:text-sand"
              />
            </div>
            <Combobox.Empty className="body-6 px-4 text-center text-muted not-empty:py-6">Nothing found.</Combobox.Empty>
            <Combobox.List data-lenis-prevent="" className="min-h-0 overflow-y-auto overscroll-contain p-1.5 outline-none empty:p-0">
              {(option: string) => (
                <Combobox.Item key={option} value={option} className={optionCls}>
                  {option}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
