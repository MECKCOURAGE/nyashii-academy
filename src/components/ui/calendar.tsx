"use client";

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import Select from "./select";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
].map((label, i) => ({ value: String(i), label }));

const arrowCls =
  "grid size-11 max-[359.98px]:size-8 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-300 ease-weighted hover:bg-tint-2 disabled:pointer-events-none disabled:opacity-40";

const pickerCls = "title-4 min-h-11 rounded-full border border-hairline bg-white px-3 max-[359.98px]:gap-1 max-[359.98px]:px-2.5 hover:border-sand";

/**
 * One month of days, with the month and the year each on a dropdown so a birth year is two taps
 * away. Days after `latest` cannot be picked. Adapted from CareTracker's calendar.
 */
export default function Calendar({
  selected,
  onSelect,
  openAt,
  earliestYear,
  latest,
}: {
  selected?: Date;
  onSelect: (date: Date) => void;
  /** The month shown first when no day is selected yet. */
  openAt: Date;
  earliestYear: number;
  latest: Date;
}) {
  const [month, setMonth] = useState(selected ?? openAt);
  const year = month.getFullYear();
  const latestYear = latest.getFullYear();

  const years = Array.from({ length: latestYear - earliestYear + 1 }, (_, i) => {
    const value = String(latestYear - i);
    return { value, label: value };
  });

  /** Shows a month, stopping at the first and last ones that can be picked from. */
  function show(nextYear: number, nextMonth: number) {
    const time = new Date(nextYear, nextMonth, 1).getTime();
    const first = new Date(earliestYear, 0, 1).getTime();
    const last = new Date(latestYear, latest.getMonth(), 1).getTime();
    setMonth(new Date(Math.min(Math.max(time, first), last)));
  }

  return (
    <div className="p-3 max-[359.98px]:px-2">
      <div className="mb-2 flex items-center justify-between gap-1">
        <button
          type="button"
          aria-label="Previous month"
          disabled={year === earliestYear && month.getMonth() === 0}
          onClick={() => show(year, month.getMonth() - 1)}
          className={arrowCls}
        >
          <CaretLeftIcon size={18} />
        </button>
        <div className="flex items-center gap-1.5">
          <Select
            aria-label="Month"
            options={year === latestYear ? MONTHS.slice(0, latest.getMonth() + 1) : MONTHS}
            value={String(month.getMonth())}
            onValueChange={(value) => show(year, Number(value))}
            className={pickerCls}
          />
          <Select
            aria-label="Year"
            options={years}
            value={String(year)}
            onValueChange={(value) => show(Number(value), month.getMonth())}
            className={pickerCls}
          />
        </div>
        <button
          type="button"
          aria-label="Next month"
          disabled={year === latestYear && month.getMonth() === latest.getMonth()}
          onClick={() => show(year, month.getMonth() + 1)}
          className={arrowCls}
        >
          <CaretRightIcon size={18} />
        </button>
      </div>

      <DayPicker
        mode="single"
        required
        selected={selected}
        onSelect={onSelect}
        month={month}
        onMonthChange={setMonth}
        startMonth={new Date(earliestYear, 0, 1)}
        endMonth={latest}
        disabled={{ after: latest }}
        hideNavigation
        showOutsideDays
        classNames={{
          // The month and year are named by the dropdowns above; screen readers still hear this one.
          month_caption: "sr-only",
          month_grid: "w-full border-collapse",
          weekdays: "flex",
          weekday: "caption-2 flex-1 py-1 text-center text-muted",
          week: "flex",
          day: "flex-1 p-0 text-center",
          day_button:
            "body-6 mx-auto grid size-10 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-tint-2 disabled:pointer-events-none",
          today: "[&>button]:font-semibold [&>button]:ring-1 [&>button]:ring-sand [&>button]:ring-inset",
          outside: "text-muted",
          disabled: "opacity-35",
          selected: "[&>button]:bg-leather [&>button]:text-white [&>button]:hover:bg-leather",
        }}
      />
    </div>
  );
}
