import { discountPercent, pricing } from "./pricing";
import { site } from "./site";

/* Register page wording (section 6 of the brief). */

const firstPaid = `"first ${pricing.discount.spots} paid"`;

export const register = {
  title: "Registration & Payment",
  lead: `Register for the Beginners Class starting ${site.start.short}.`,
  groups: {
    personal: "Personal Info",
    location: "Location",
    payment: "Payment",
  },
  fields: {
    firstName: { label: "First Name", info: "Write your names the way you want them on your certificate." },
    lastName: { label: "Last Name", info: "Write your names the way you want them on your certificate."  },
    email: { label: "Email", info: "Your receipt, directions, and start date go to this address." },
    phone: { label: "WhatsApp Number", info: "The number you use on WhatsApp. For a number outside Nigeria, change the country code first." },
    dob: { label: "Date of Birth", },
    gender: { label: "Gender", placeholder: "Choose one", options: ["Male", "Female"] },
    country: { label: "Country", search: "Search country" },
    state: { label: "State", placeholder: "Choose your state", search: "Search state" },
    /** In place of "State" for every country but Nigeria. */
    region: { label: "State or Region", placeholder: "Choose your state or region", search: "Search state or region", loading: "Loading the list" },
    city: { label: "City" },
    /* Not asked: every registration is for this class. The result screen repeats it. */
    classChoice: { label: "Class", value: "Beginners Class (8th Feb 2027)" },
  },
  /** The first and last name together, on the receipt. */
  certificateLabel: "Name on certificate",
  payment: {
    methodLabel: "How do you want to pay?",
    online: {
      label: "Pay Online",
      detail: "Card, Bank Transfer, or USSD via Paystack",
    },
    factory: {
      label: "Pay at Kubwa Factory",
      detail: `Creates a pending reference ID to bring to ${site.contact.addressShort}`,
      reminder: `The ${firstPaid} discount only locks after confirmed payment.`,
    },
    amountLabel: { online: "To pay now", factory: "To pay at the factory" },
  },
  /** The words around the link to the privacy and terms page. */
  consent: {
    before: "I agree to the Academy's",
    link: "Privacy notice and terms.",
    newTab: "(opens in a new tab)",
  },
  summary: {
    title: "Your registration",
    className: "Beginners Class",
    labels: { fee: "Fee", starts: "Starts", length: "Length" },
    /** The heading of the contact card. */
    questions: "Questions?",
    discount: `First ${pricing.discount.spots} paid registrations get up to ${discountPercent}% off`,
    length: "5 weeks, 3 days/week",
    counterRule: "The number only drops after a payment is confirmed.",
    /** In place of the counter once every discounted spot has been paid for. */
    soldOut: `All ${pricing.discount.spots} discounted spots have been taken.`,
  },
  submit: { online: "Register and pay", factory: "Register and get reference" },
  /** When the payment provider does not confirm a payment. */
  paymentFailed: "The payment was not confirmed. Try again, or choose Pay at Kubwa Factory.",
  processing: {
    provider: "Paystack",
    title: "Confirming your payment",
    note: "This is a simulated payment. No money is taken.",
  },
  paid: {
    badge: "Paid",
    title: "Payment confirmed. Your spot is locked.",
    /** When the payment was at the full fee, there is no discounted spot to lock. */
    titleFullFee: "Payment confirmed. You are registered.",
    email: `We have sent an email from ${site.contact.email} with your receipt, directions, and start date.`,
    refLabel: "Payment reference",
    amount: "Amount paid",
    spotsLeft: "Discounted spots left now",
    home: "Back to the Academy",
  },
  pending: {
    badge: "Pending",
    title: "You are registered. Payment is pending.",
    text: `Bring this reference to the factory at ${site.contact.addressShort} to pay.`,
    reminder: `The ${firstPaid} discount only locks after confirmed payment.`,
    refLabel: "Pending reference ID",
    amount: "To pay at the factory",
    spotsLeft: "Discounted spots left",
    unchanged: "(unchanged)",
  },
  again: "Start another registration",
};

/** What the form says when a field is missing or wrong. */
export const fieldMessages = {
  firstName: "Enter your First Name.",
  lastName: "Enter your Last Name.",
  email: "Enter your Email Address.",
  emailFormat: "Enter a Valid email",
  phone: "Enter your WhatsApp Number.",
  dob: "Enter your Date of Birth.",
  dobFormat: "Enter a Real Date",
  dobFuture: "Your Date of Birth cannot be in the future.",
  gender: "Choose your Gender.",
  state: "Choose your State.",
  city: "Enter your City.",
  payMethod: "Choose how you want to pay.",
  consent: "Tick the box to agree before you continue.",
};
