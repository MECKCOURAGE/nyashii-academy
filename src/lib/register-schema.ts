import * as yup from "yup";
import { nigerianStates } from "@/data/nigeria";
import { fieldMessages as say, register } from "@/data/register";
import { OLDEST_AGE, parseDate } from "./dates";
import { phoneProblem, type CountryCode } from "./phone";
import { HOME_COUNTRY, countries } from "./places";

/*
 * What the registration form accepts, written with yup the way CareTracker's forms are. Every
 * field is required. These checks are for the visitor's convenience: the server that receives real
 * registrations must run them again.
 */

const { gender } = register.fields;

export const registerSchema = yup.object({
  // 1. Personal Info
  firstName: yup.string().trim().required(say.firstName),
  lastName: yup.string().trim().required(say.lastName),
  email: yup
    .string()
    .trim()
    .required(say.email)
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, say.emailFormat),
  /** In full, with the country code: +2348012345678. */
  phone: yup
    .string()
    .required(say.phone)
    .test("mobile", function (value) {
      const problem = value ? phoneProblem(value, this.parent.phoneCountry as CountryCode) : "";
      return problem ? this.createError({ message: problem }) : true;
    }),
  phoneCountry: yup.string().required(),
  /** As yyyy-mm-dd, or exactly what was typed when that is not a date. */
  dob: yup
    .string()
    .required(say.dob)
    .test("real-date", say.dobFormat, (value) => {
      const date = parseDate(value ?? "");
      return date !== null && date.getFullYear() >= new Date().getFullYear() - OLDEST_AGE;
    })
    .test("past", say.dobFuture, (value) => {
      const date = parseDate(value ?? "");
      return date === null || date < new Date();
    }),
  gender: yup.string().required(say.gender).oneOf(gender.options, say.gender),

  // 2. Location
  country: yup.string().required().oneOf(countries),
  /** Outside Nigeria the form offers the chosen country's own list (lib/places.ts), so only being empty is wrong. */
  state: yup
    .string()
    .trim()
    .required(say.state)
    .when("country", { is: HOME_COUNTRY, then: (state) => state.oneOf(nigerianStates, say.state) }),
  city: yup.string().trim().required(say.city),

  // 3. Payment
  payMethod: yup.string().required(say.payMethod).oneOf(["online", "factory"], say.payMethod),
  consent: yup.boolean().required(say.consent).oneOf([true], say.consent),
});

export type RegisterValues = yup.InferType<typeof registerSchema>;
export type FieldName = keyof RegisterValues;

export const emptyRegistration: RegisterValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  phoneCountry: "NG",
  dob: "",
  gender: "",
  country: HOME_COUNTRY,
  state: "",
  city: "",
  payMethod: "online",
  consent: false,
};

/** The fields of each step, in the order they appear. A step is left only when all of its own are right. */
export const STEP_FIELDS: FieldName[][] = [
  ["firstName", "lastName", "email", "phone", "dob", "gender"],
  ["country", "state", "city"],
  ["payMethod", "consent"],
];

/** The name printed on a certificate: first name, then last name. */
export const certificateName = ({ firstName, lastName }: Pick<RegisterValues, "firstName" | "lastName">) =>
  `${firstName} ${lastName}`.replace(/\s+/g, " ").trim();
