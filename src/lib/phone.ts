import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
} from "libphonenumber-js/mobile";

/*
 * Phone numbers of any country. Visitors type the number the way they say it (0801 234 5678); the
 * form sends it in full (+2348012345678). The numbers are for WhatsApp, so they are checked
 * against each country's mobile numbers. Adapted from CareTracker's phone number input.
 */

export type { CountryCode };

export type PhoneCountry = { code: CountryCode; name: string; callingCode: string };

const names = new Intl.DisplayNames(["en"], { type: "region" });

/** Every country with a calling code, by name. */
export const phoneCountries: PhoneCountry[] = getCountries()
  .map((code) => ({ code, name: names.of(code) ?? code, callingCode: getCountryCallingCode(code) }))
  .sort((a, b) => a.name.localeCompare(b.name));

/** The full number, +2348012345678, from what was typed for a country. "" when nothing was. */
export function fullNumber(typed: string, country: CountryCode): string {
  const digits = typed.replace(/\D/g, "");
  if (!digits) return "";
  return parsePhoneNumberFromString(digits, country)?.number ?? `+${getCountryCallingCode(country)}${digits}`;
}

/**
 * What to show for something typed, pasted or filled in by the browser. Usually its digits. A
 * number that arrives with its country code (+44 7400 123456) picks that country and drops the code.
 */
export function readTyped(raw: string, country: CountryCode): { digits: string; country: CountryCode } {
  const digits = raw.replace(/\D/g, "");
  const withCode =
    /^\s*\+/.test(raw) || (digits.startsWith(getCountryCallingCode(country)) && !isValidPhoneNumber(digits, country))
      ? parsePhoneNumberFromString(`+${digits}`)
      : undefined;

  return withCode?.country && withCode.isValid()
    ? { digits: withCode.formatNational().replace(/\D/g, ""), country: withCode.country }
    : { digits, country };
}

/** What is wrong with a full number, in words for the visitor, or "" when it is fine. */
export function phoneProblem(full: string, country: CountryCode): string {
  const name = names.of(country) ?? country;
  const length = validatePhoneNumberLength(full);
  if (length === "TOO_SHORT") return `This number is too short for ${name}.`;
  if (length === "TOO_LONG") return `This number is too long for ${name}.`;
  return isValidPhoneNumber(full) ? "" : `Enter a valid mobile number for ${name}.`;
}
