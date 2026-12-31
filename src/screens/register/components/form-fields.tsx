"use client";

import { useRef, type ComponentProps } from "react";
import { useController, useFormContext } from "react-hook-form";
import DateInput from "@/components/ui/date-input";
import { Field, describe, type FieldText } from "@/components/ui/field";
import { controlCls } from "@/components/ui/field-style";
import PhoneInput from "@/components/ui/phone-input";
import Select, { type SelectOption } from "@/components/ui/select";
import type { FieldName, RegisterValues } from "@/lib/register-schema";
import type { CountryCode } from "@/lib/phone";

/*
 * The registration form's fields: each ties one of the shared controls to a value of the form and
 * puts the label, the info, the hint and the error around it (components/ui/field.tsx).
 */

/** The fields whose value is text, which is all of them but the consent. */
type TextName = Exclude<FieldName, "consent">;
type Props = Omit<FieldText, "error"> & { name: TextName };

/** How long after a field is left before it is checked: a tap in progress must land before anything moves. */
const LEAVING_WAIT_MS = 250;

/**
 * A field's value and what is wrong with it. It is checked when the visitor leaves it, and once
 * it has been marked wrong it is checked again at every change, so the mark goes as soon as it is right.
 */
export function useField<Name extends FieldName>(name: Name) {
  const { control, trigger } = useFormContext<RegisterValues>();
  const { field, fieldState } = useController({ control, name });
  const timer = useRef<number>(undefined);

  return {
    value: field.value,
    error: fieldState.error?.message,
    change(value: RegisterValues[Name]) {
      field.onChange(value);
      if (fieldState.invalid) void trigger(name);
    },
    leave() {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(field.onBlur, LEAVING_WAIT_MS);
    },
  };
}

/** A single line of text. */
export function TextField({ name, ...text }: Props & Pick<ComponentProps<"input">, "type" | "inputMode" | "autoComplete">) {
  const { label, info, hint, type = "text", ...inputProps } = text;
  const { value, error, change, leave } = useField(name);
  return (
    <Field id={name} label={label} info={info} hint={hint} error={error}>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) => change(event.target.value)}
        onBlur={leave}
        aria-required="true"
        className={controlCls(error)}
        {...describe(name, { hint, error })}
        {...inputProps}
      />
    </Field>
  );
}

/** One answer from a list that opens. */
export function SelectField({ name, options, placeholder, ...text }: Props & { options: SelectOption[]; placeholder: string }) {
  const { value, error, change, leave } = useField(name);
  return (
    <Field id={name} {...text} error={error}>
      <Select
        id={name}
        options={options}
        value={value}
        onValueChange={change}
        onLeave={leave}
        placeholder={placeholder}
        aria-labelledby={`${name}-label ${name}`}
        aria-required="true"
        className={`${controlCls(error)} data-placeholder:text-sand`}
        {...describe(name, { hint: text.hint, error })}
      />
    </Field>
  );
}

/** A date in the past, typed or picked from a calendar. */
export function DateField({ name, ...text }: Props) {
  const { value, error, change, leave } = useField(name);
  return (
    <Field id={name} {...text} error={error}>
      <DateInput
        id={name}
        value={value}
        onValueChange={change}
        onLeave={leave}
        error={error}
        aria-required="true"
        {...describe(name, { hint: text.hint, error })}
      />
    </Field>
  );
}

/** The WhatsApp number, with its country code. */
export function PhoneField(text: Omit<Props, "name">) {
  const { getValues, setValue } = useFormContext<RegisterValues>();
  const { value, error, change, leave } = useField("phone");
  return (
    <Field id="phone" {...text} error={error}>
      <PhoneInput
        id="phone"
        value={value}
        country={getValues("phoneCountry") as CountryCode}
        onValueChange={(phone, country) => {
          // The country first: the number is checked against it.
          setValue("phoneCountry", country);
          change(phone);
        }}
        onLeave={leave}
        error={error}
        aria-required="true"
        {...describe("phone", { hint: text.hint, error })}
      />
    </Field>
  );
}
