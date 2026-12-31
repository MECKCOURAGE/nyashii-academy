"use client";

import { useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Field, describe } from "@/components/ui/field";
import SearchSelect from "@/components/ui/search-select";
import { nigerianStates } from "@/data/nigeria";
import { register } from "@/data/register";
import { HOME_COUNTRY, countries, statesOf } from "@/lib/places";
import type { RegisterValues } from "@/lib/register-schema";
import { TextField, useField } from "./form-fields";

const text = register.fields;

/** The country: Nigeria until the visitor chooses another. */
export function CountryField() {
  const { setValue, clearErrors } = useFormContext<RegisterValues>();
  const { value, error, change, leave } = useField("country");
  return (
    <Field id="country" label={text.country.label} error={error}>
      <SearchSelect
        id="country"
        options={countries}
        value={value}
        onValueChange={(next) => {
          if (next === value) return;
          change(next);
          // A state and a city belong to the country they were given for.
          setValue("state", "");
          setValue("city", "");
          clearErrors(["state", "city"]);
        }}
        onLeave={leave}
        searchLabel={text.country.search}
        error={error}
        aria-labelledby="country-label country"
        aria-required="true"
        {...describe("country", { error })}
      />
    </Field>
  );
}

/** The state, from the list of the chosen country. If that list cannot be fetched, it is typed instead. */
export function StateField() {
  const country = useWatch<RegisterValues, "country">({ name: "country" });
  const { value, error, change, leave } = useField("state");
  const [fetched, setFetched] = useState<{ country: string; states: string[] | "failed" }>();

  useEffect(() => {
    if (country === HOME_COUNTRY) return;
    let live = true;
    statesOf(country).then(
      (states) => live && setFetched({ country, states }),
      () => live && setFetched({ country, states: "failed" }),
    );
    return () => {
      live = false;
    };
  }, [country]);

  const home = country === HOME_COUNTRY;
  const states = home ? nigerianStates : fetched?.country === country ? fetched.states : undefined;
  const { label, placeholder, search } = home ? text.state : text.region;

  if (states === "failed") return <TextField name="state" label={label} autoComplete="address-level1" />;

  return (
    <Field id="state" label={label} error={error}>
      <SearchSelect
        // A new list for a new country, so nothing searched for in the last one is left behind.
        key={country}
        id="state"
        options={states ?? []}
        value={value}
        onValueChange={change}
        onLeave={leave}
        placeholder={states ? placeholder : text.region.loading}
        searchLabel={search}
        disabled={!states}
        error={error}
        aria-labelledby="state-label state"
        aria-required="true"
        {...describe("state", { error })}
      />
    </Field>
  );
}
