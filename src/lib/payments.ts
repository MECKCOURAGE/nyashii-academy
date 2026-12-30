/*
 * SAMPLE PAYMENTS. No money is taken and nothing is sent anywhere. In production this file is
 * replaced by Paystack: `payOnline` opens its checkout, where the visitor picks card, bank transfer or
 * USSD, and the payment only counts once Paystack confirms it.
 */

export type PaymentResult =
  /** The provider has confirmed the money arrived. Only this takes a discounted spot. */
  | { status: "confirmed"; reference: string; amount: number }
  /** The visitor backed out, or the payment did not go through. */
  | { status: "failed" };

/** How long the sample payment pretends to wait for the provider. */
const SAMPLE_WAIT_MS = 1800;

/** A short code that reads cleanly aloud: no 0/O and no 1/I. */
function code(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  return out;
}

/** SAMPLE: waits a moment, then reports the payment as confirmed. */
export function payOnline({ amount }: { amount: number }): Promise<PaymentResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve({ status: "confirmed", reference: `NLA-PAID-${code()}`, amount }), SAMPLE_WAIT_MS);
  });
}

/** The reference a visitor takes to the factory to pay there. Nothing has been paid yet. */
export function createPendingReference(): string {
  return `NLA-PEND-${code()}`;
}
