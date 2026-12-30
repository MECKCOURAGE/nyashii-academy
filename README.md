# Nyashii Leather Academy

The website of the Nyashii Leather Academy: the home page, registration and payment, and public
certificate verification. Built with Next.js (App Router), React, TypeScript and Tailwind CSS,
laid out the same way as the Nyashii Leather store project.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run lint
npm run build    # production build
npm run start    # serves the production build
```

It needs Node.js 20.9 or newer. The build needs internet access: it downloads the Manrope font.
`npm install` prints version warnings about eslint; they are harmless.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home: hero, film, curriculum, the three steps beside what every student gets, location, alumni, FAQ, second film |
| `/register` | Registration and payment, always for the Beginners Class |
| `/privacy-and-terms` | Privacy, terms and the public certificate list, linked from the consent box |
| `/verify` | Search for a graduate by name or Certificate ID (`/verify?q=...`) |
| `/verify/<Certificate ID>` | A graduate's public certificate page, where the QR code leads |

## Where things live

```
src/app/         routes only: each page.tsx sets its metadata and renders a screen
src/screens/     one folder per page: page.tsx and its components/
src/components/  layout/ (header, footer, logo), providers/ (smooth scroll), ui/ (shared pieces)
src/data/        all wording and facts, one file per page or topic
src/hooks/       use-spots, use-scroll-to, use-motion, use-address-query
src/lib/         spots-store, payments, certificate-search, register-schema, dates, phone, seo, format
public/          brand/ (logo files), images/ (photos from the Nyashii Leather store) and videos/ (the two films)
```

## Shared look

- **Buttons** come from [`src/components/ui/button.tsx`](src/components/ui/button.tsx): every call to
  action is a pill with its words in small capitals and a round badge at the end. The badge holds an
  arrow (or an icon passed as `icon`); on hover the arrow drops out and another drops in. The
  colours of each kind of button are at the top of that file (`variants` and `badgeTones`).
- **Corners**: buttons, pills and form fields are `rounded-full`, cards and large containers
  `rounded-3xl` (see [`src/components/ui/card.tsx`](src/components/ui/card.tsx)), boxes inside a card
  `rounded-2xl`.
- **Hover underline**: the `link-underline` class in [`src/app/globals.css`](src/app/globals.css).
  Put it on the element that holds a link's words; it is not for filled buttons.

- **Form fields**: the date picker ([`date-input.tsx`](src/components/ui/date-input.tsx)), phone number
  ([`phone-input.tsx`](src/components/ui/phone-input.tsx)) and dropdown
  ([`select.tsx`](src/components/ui/select.tsx)) are adapted from the CareTracker project. Their shared
  look is in [`field-style.ts`](src/components/ui/field-style.ts); the label, info,
  hint and error around them are in [`field.tsx`](src/components/ui/field.tsx).
- **The registration form** has three steps ([`multi-step-form.tsx`](src/components/ui/multi-step-form.tsx)),
  run by React Hook Form and checked by yup. What each field accepts, and which step it is in, is in
  [`src/lib/register-schema.ts`](src/lib/register-schema.ts); the wording is in [`src/data/register.ts`](src/data/register.ts).
- **Films** are listed in [`src/data/videos.ts`](src/data/videos.ts) and played by
  [`src/components/ui/video-player.tsx`](src/components/ui/video-player.tsx). To swap one, put a
  compressed H.264 MP4 and a poster in `public/videos` and change its entry, with the file's real
  width and height: the frame takes its shape from them.
- **A class's price**: set it in [`src/data/pricing.ts`](src/data/pricing.ts). A price of `null` shows
  as "Price coming soon" everywhere, the FAQ included.

## Prices and the discount

Every fee, the discount price and the number of discounted spots are in one file:
[`src/data/pricing.ts`](src/data/pricing.ts). Every price on the site, and every sentence that
mentions the discount, is built from it.

While a discounted spot is open, the Beginners price shows as the full fee crossed out, the
discount price beside it, and the spots left. Once all spots are paid for it shows the full fee
only. Only a confirmed payment takes a spot; registering to pay at the factory does not. The
other classes are never discounted. The one component that draws this is
[`src/components/ui/beginners-price.tsx`](src/components/ui/beginners-price.tsx).

## Sample data: replace before launch

Payments, the spots counter and the graduate records are samples for now. While
`site.sampleData` in [`src/data/site.ts`](src/data/site.ts) is `true`, the Verify page offers
"Try a sample", the wait after "Register and pay" says the payment is simulated, and sample
certificates stay out of search engines. Each sample sits behind one file, so only these change:

| File | Now | Replace with |
| --- | --- | --- |
| [`src/lib/payments.ts`](src/lib/payments.ts) | Confirms after a short wait; no money moves | The payment provider (Paystack) |
| [`src/lib/spots-store.ts`](src/lib/spots-store.ts) | A count kept in each visitor's own browser, starting at 6 taken | One count on the server, raised when the provider confirms a payment |
| [`src/data/graduates.ts`](src/data/graduates.ts) and [`src/lib/certificate-search.ts`](src/lib/certificate-search.ts) | Six made-up graduates | The Academy's real records |
| [`src/data/qr.ts`](src/data/qr.ts) | A QR code for the first sample certificate | Not needed once certificates carry their own codes |

Also still to do before launch:

- Set `SAMPLE_SPOTS_TAKEN` to `0` in `src/lib/spots-store.ts` if the browser counter is still in use.
- The registration form checks its fields in the browser only. The server that receives real
  registrations must check them again, with the same yup schema
  ([`src/lib/register-schema.ts`](src/lib/register-schema.ts)), and store the form.
- The confirmation screen says an email has been sent. Nothing sends it yet.
- Graduates' photos: the certificate page shows initials until the real records have pictures.
- Have a lawyer read [`src/data/policy.ts`](src/data/policy.ts), the privacy and terms wording. A point
  given a `confirm` line shows as "To confirm" and keeps the page out of search engines.
- Set `site.sampleData` to `false` once the above are real.
- `site.url` is set to `https://academy.nyashii.com`. Change it if the site goes live elsewhere.

## Privacy

A graduate's public page shows their name, photo, class, dates and Certificate ID, and nothing
else. Phone numbers, emails, home addresses, and payment details must never be added to a
graduate's record.
