"use client";

import { Suspense, lazy, useState } from "react";
import { Combobox } from "@base-ui/react/combobox";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { fullNumber, phoneCountries, readTyped, type CountryCode, type PhoneCountry } from "@/lib/phone";
import { compositeCls, optionCls, popupCls, type ControlProps } from "./field-style";

const Flag = lazy(() => import("./flag"));

/**
 * A phone number: the country code on the left, from a list that can be searched, then the number
 * as it is usually said (0801 234 5678). `value` is the full number (+2348012345678), and
 * `country` the country it belongs to when the field first shows. Adapted from CareTracker's phone number input.
 */
export default function PhoneInput({
  id,
  value,
  country: firstCountry,
  onValueChange,
  onLeave,
  error,
  ...aria
}: ControlProps & {
  value: string;
  country: CountryCode;
  onValueChange: (value: string, country: CountryCode) => void;
}) {
  const [country, setCountry] = useState(firstCountry);
  const [digits, setDigits] = useState(() => readTyped(value, firstCountry).digits);

  function set(nextDigits: string, nextCountry: CountryCode) {
    setDigits(nextDigits);
    setCountry(nextCountry);
    onValueChange(fullNumber(nextDigits, nextCountry), nextCountry);
  }

  return (
    <div className={compositeCls(error)}>
      <CountrySelect value={country} onChange={(next) => set(digits, next)} />
      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-hairline" />
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Enter phone number"
        value={digits}
        onChange={(event) => {
          const typed = readTyped(event.target.value, country);
          set(typed.digits, typed.country);
        }}
        onBlur={onLeave}
        className="body-6 min-h-11 w-0 min-w-0 flex-1 rounded-full bg-transparent pr-5 pl-3 outline-none placeholder:text-sand"
        {...aria}
      />
    </div>
  );
}

function CountrySelect({ value, onChange }: { value: CountryCode; onChange: (country: CountryCode) => void }) {
  const selected = phoneCountries.find((country) => country.code === value) ?? null;

  return (
    <Combobox.Root
      items={phoneCountries}
      value={selected}
      itemToStringLabel={(country: PhoneCountry) => `${country.name} +${country.callingCode}`}
      onValueChange={(next) => next && onChange(next.code)}
    >
      <Combobox.Trigger
        aria-label={`Country code: ${selected?.name} +${selected?.callingCode}`}
        className="body-6 flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-5"
      >
        +{selected?.callingCode}
        <CaretDownIcon size={14} aria-hidden="true" />
      </Combobox.Trigger>

      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} align="start" collisionPadding={8} className="z-60 outline-none">
          <Combobox.Popup
            aria-label="Choose a country code"
            className={`flex max-h-[min(22rem,var(--available-height))] w-[min(20rem,calc(100vw-2rem))] flex-col overflow-hidden ${popupCls}`}
          >
            <div className="border-b border-hairline p-2">
              <Combobox.Input
                aria-label="Search country"
                placeholder="Search country"
                className="body-6 min-h-11 w-full rounded-full border border-hairline bg-tint-1 px-4 placeholder:text-sand"
              />
            </div>
            <Combobox.Empty className="body-6 px-4 text-center text-muted not-empty:py-6">No country found.</Combobox.Empty>
            <Combobox.List data-lenis-prevent="" className="min-h-0 overflow-y-auto overscroll-contain p-1.5 outline-none empty:p-0">
              {(country: PhoneCountry) => (
                <Combobox.Item key={country.code} value={country} className={optionCls}>
                  <span aria-hidden="true" className="h-4 w-6 shrink-0 overflow-hidden rounded-xs bg-tint-3">
                    <Suspense>
                      <Flag code={country.code} />
                    </Suspense>
                  </span>
                  <span className="min-w-0 flex-1 truncate">{country.name}</span>
                  <span className="shrink-0 opacity-75">+{country.callingCode}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
