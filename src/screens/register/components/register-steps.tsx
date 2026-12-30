"use client";

import { nigerianStates } from "@/data/nigeria";
import { register } from "@/data/register";
import { DateField, FixedField, PhoneField, SelectField, TextField } from "./form-fields";

/* The first two steps of the registration form. The third is payment-fields.tsx. */

const { fields } = register;

const toOptions = (words: string[]) => words.map((word) => ({ value: word, label: word }));
const genders = toOptions(fields.gender.options);
const states = toOptions(nigerianStates);

/** Two fields beside each other, one under the other on phones. */
const pairCls = "grid gap-x-4 gap-y-3 sm:grid-cols-2";

export function PersonalStep() {
  return (
    <div className="grid gap-3">
      <div className={pairCls}>
        <TextField name="firstName" {...fields.firstName} autoComplete="given-name" />
        <TextField name="lastName" {...fields.lastName} autoComplete="family-name" />
      </div>
      <div className={`${pairCls} mt-2`}>
        <TextField name="email" {...fields.email} type="email" inputMode="email" autoComplete="email" />
        <PhoneField {...fields.phone} />
        <DateField name="dob" {...fields.dob} />
        <SelectField name="gender" label={fields.gender.label} placeholder={fields.gender.placeholder} options={genders} />
      </div>
    </div>
  );
}

export function LocationStep() {
  const { country, state, city } = fields;
  return (
    <div className="grid gap-3">
      <FixedField name="country" label={country.label}  />
      <div className={pairCls}>
        <SelectField name="state" {...state} options={states} />
        <TextField name="city" {...city} autoComplete="address-level2" />
      </div>
    </div>
  );
}
