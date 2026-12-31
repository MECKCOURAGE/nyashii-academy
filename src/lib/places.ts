import { nigerianStates } from "@/data/nigeria";
import { phoneCountries } from "./phone";

/*
 * The countries on the registration form, and the states or regions of each. Nigeria's states are
 * the Academy's own list (data/nigeria.ts). Every other country's come from the country-region-data
 * package, which is large, so it is fetched only once a visitor chooses another country.
 */

export const HOME_COUNTRY = "Nigeria";

/** Territories the package has no regions for: islands with next to nobody living on them. */
const WITHOUT_REGIONS = ["AC", "SJ", "TA"];

const listed = phoneCountries.filter((country) => !WITHOUT_REGIONS.includes(country.code));

/** Every country, by name. */
export const countries: string[] = listed.map((country) => country.name);

/** The states or regions of a country. Fails if the list cannot be fetched. */
export async function statesOf(country: string): Promise<string[]> {
  if (country === HOME_COUNTRY) return nigerianStates;
  const code = listed.find((entry) => entry.name === country)?.code;
  const { allCountries } = await import("country-region-data");
  const regions = allCountries.find((entry) => entry[1] === code)?.[2];
  if (!regions?.length) throw new Error(`No regions listed for ${country}`);
  return regions.map(([name]) => name);
}
