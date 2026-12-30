"use client";

import { useState } from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { optionCls, popupCls } from "./field-style";

export type SelectOption = { value: string; label: string };

/**
 * A dropdown with the site's own list: the form's gender and state, the calendar's month and year. Adapted from CareTracker's calendar select.
 */
export default function Select({
  options,
  value,
  onValueChange,
  onLeave,
  placeholder,
  className,
  ...triggerProps
}: {
  options: SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Runs when the visitor is done with it: the list closed, or they moved past it. */
  onLeave?: () => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  className: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: "true";
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <BaseSelect.Root
      items={options}
      value={value || null}
      onValueChange={(next) => next && onValueChange(next)}
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onLeave?.();
      }}
      // The page behind can still be scrolled while a list is open, as with the calendar.
      modal={false}
    >
      <BaseSelect.Trigger
        className={`flex cursor-pointer items-center justify-between gap-2 text-left ${className}`}
        onBlur={() => !open && onLeave?.()}
        {...triggerProps}
      >
        <BaseSelect.Value placeholder={placeholder} />
        <BaseSelect.Icon className="shrink-0">
          <CaretDownIcon size={18} />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-70 outline-none">
          <BaseSelect.Popup
            data-lenis-prevent=""
            className={`max-h-[min(18rem,var(--available-height))] min-w-(--anchor-width) overflow-y-auto overscroll-contain p-1.5 ${popupCls}`}
          >
            {options.map((option) => (
              <BaseSelect.Item key={option.value} value={option.value} className={optionCls}>
                <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
