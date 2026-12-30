import { site } from "./site";

/* Verify page and graduate profile wording (section 7 of the brief). */
export const verify = {
  title: "Verify a Certificate",
  lead: "Check a graduate by Name or Certificate ID.",
  why: "This keeps our certificates credible and impossible to fake.",
  inputLabel: "Name or Certificate ID",
  placeholder: "e.g. NYL-2027-BEG-001",
  button: "Verify",
  /** The two ways to check a certificate, above the search. */
  ways: {
    or: "Or",
    /** On the two pictures: they are not a real graduate's. */
    example: "Example",
    scan: {
      title: "Scan the QR code",
      intro: "Every certificate has its own QR code.",
      steps: [
        "Open the camera on your phone.",
        "Point it at the QR code on the certificate.",
        "Tap the link that appears to open the graduate's page.",
      ],
    },
    type: {
      title: "Type the Certificate ID",
      intro: "No camera? Use the ID on the certificate.",
      steps: [
        "Find the Certificate ID on the certificate.",
        "Type it in the search box below, exactly as printed.",
        "Press Verify, then open the graduate's page.",
      ],
    },
    goToSearch: "Go to the search box",
  },
  /** The search under them. */
  search: {
    title: "Check a certificate here",
    text: "Type the Certificate ID to confirm the student trained with us. If you don't have the ID, type the graduate's name.",
  },
  /** Above the list of results. */
  found: (count: number) => (count === 1 ? "1 graduate found" : `${count} graduates found`),
  view: "View",
  badge: "Verified Nyashii Academy Graduate",
  labels: {
    name: "Participant Name",
    classAttended: "Class Attended",
    start: "Start date",
    end: "End date",
    id: "Certificate ID",
  },
  none: {
    title: "No graduate found",
    text: "Check the spelling or type the Certificate ID exactly as printed on the certificate.",
  },
  invalid: "Type a name or a Certificate ID to search.",
  missing: {
    badge: "Not verified",
    title: "We could not find this certificate",
    text: "This Certificate ID is not in the Nyashii Academy database. Check the ID printed on the certificate and try again.",
  },
  /** After the facts on a graduate's page. */
  trainedAt: `Trained at the ${site.parent} factory, ${site.contact.addressShort}.`,
  copy: { idle: "Copy", copied: "Copied", failed: "Copy failed. Select the text instead." },
  samplesLead: "Try a sample",
  /** Things to try while the records are samples: a real sample ID, part of a name, an unknown ID. */
  samples: [
    { label: "NYL-2027-BEG-001", query: "NYL-2027-BEG-001" },
    { label: "Okafor", query: "Okafor" },
    { label: "An unknown ID", query: "NYL-2027-BEG-999" },
  ],
};
