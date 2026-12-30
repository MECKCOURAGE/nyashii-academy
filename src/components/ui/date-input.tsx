"use client";

import { useRef, useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { OLDEST_AGE, addSlashes, formatDate, isoDate, parseDate } from "@/lib/dates";
import Calendar from "./calendar";
import { compositeCls, popupCls, type ControlProps } from "./field-style";

/** With no date yet, the calendar opens this many years back: nearer to most birthdays than today. */
const OPEN_YEARS_BACK = 20;

const iconButtonCls =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-300 ease-weighted hover:bg-tint-2";

/**
 * A date in the past: typed as dd/mm/yyyy (the slashes put themselves in) or picked from a
 * calendar. With a mouse, clicking anywhere in the field opens the calendar. On a touch screen
 * only the calendar button does, because the keyboard would cover it. `value` is the date
 * as yyyy-mm-dd, or exactly what was typed when that is not a date, so it can say so.
 * Adapted from CareTracker's date picker.
 */
export default function DateInput({
  id,
  value,
  onValueChange,
  onLeave,
  error,
  ...aria
}: ControlProps & { value: string; onValueChange: (value: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [text, setShown] = useState(() => {
    const given = parseDate(value);
    return given ? formatDate(given) : value;
  });
  const [open, setOpen] = useState(false);

  const date = parseDate(text);

  function setText(next: string) {
    setShown(next);
    const typed = parseDate(next);
    onValueChange(typed ? isoDate(typed) : next.trim());
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next, details) => {
        // Going back to the field to type is not a reason to close the calendar.
        const target = details.event.target;
        if (!next && details.reason === "outside-press" && target instanceof Node && input.current?.contains(target)) return;
        setOpen(next);
        if (!next) onLeave?.();
      }}
    >
      <div ref={box} className={compositeCls(error)}>
        <input
          ref={input}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="bday"
          placeholder="dd/mm/yyyy"
          value={text}
          onChange={(event) => {
            const next = event.target.value;
            // Slashes are only added going forward, or they could never be deleted.
            setText(next.length > text.length ? addSlashes(next) : next);
          }}
          onBlur={() => {
            // Eight digits pasted in one go have no slashes yet.
            const given = date ?? parseDate(addSlashes(text));
            if (given) setText(formatDate(given));
            if (!open) onLeave?.();
          }}
          onPointerUp={(event) => event.pointerType !== "touch" && setOpen(true)}
          className="body-6 min-h-11 w-0 min-w-0 flex-1 rounded-full bg-transparent pl-5 outline-none placeholder:text-sand"
          {...aria}
        />
        {text && (
          <button
            type="button"
            aria-label="Clear date"
            onClick={() => {
              setText("");
              input.current?.focus();
            }}
            className={iconButtonCls}
          >
            <XIcon size={16} />
          </button>
        )}
        <Popover.Trigger aria-label="Open calendar" className={iconButtonCls}>
          <CalendarBlankIcon size={20} />
        </Popover.Trigger>
      </div>

      <Popover.Portal>
        <Popover.Positioner anchor={box} sideOffset={6} align="start" collisionPadding={8} className="z-60 outline-none">
          <Popover.Popup
            aria-label="Choose a date"
            data-lenis-prevent=""
            // Opened by clicking the field: stay there, so typing carries on. Opened by its button: go in.
            initialFocus={() => document.activeElement !== input.current}
            className={`max-h-(--available-height) w-[min(21rem,calc(100vw-1rem))] overflow-y-auto ${popupCls}`}
          >
            <PastCalendar
              selected={date ?? undefined}
              onSelect={(day) => {
                setText(formatDate(day));
                setOpen(false);
                onLeave?.();
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/** The calendar up to today. It is only drawn once opened, so "today" is the visitor's own. */
function PastCalendar({ selected, onSelect }: { selected?: Date; onSelect: (date: Date) => void }) {
  const [today] = useState(() => new Date());
  const earliestYear = today.getFullYear() - OLDEST_AGE;
  const usable = selected && selected <= today && selected.getFullYear() >= earliestYear ? selected : undefined;

  return (
    <Calendar
      // Follows a date typed while the calendar is open.
      key={usable?.getTime()}
      selected={usable}
      onSelect={onSelect}
      openAt={new Date(today.getFullYear() - OPEN_YEARS_BACK, today.getMonth(), 1)}
      earliestYear={earliestYear}
      latest={today}
    />
  );
}
