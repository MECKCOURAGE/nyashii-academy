import { pricing } from "@/data/pricing";

/*
 * SAMPLE DISCOUNT COUNTER. How many of the discounted spots have been paid for. For now the
 * number lives in the visitor's own browser (localStorage), so each visitor has a count of their
 * own. In production this file is replaced by the Academy's server, which keeps one count for
 * everybody and raises it when the payment provider confirms a payment. Components read it
 * through hooks/use-spots.ts.
 *
 * The rule that must survive that change: only a CONFIRMED payment takes a spot. Registering
 * without paying, or choosing to pay at the factory, does not.
 */

/**
 * SAMPLE: how many spots are shown as already taken before anyone has paid in this browser, so
 * the counter looks the way it will mid-launch (14 of 20 left). Set it to 0 before launch.
 */
const SAMPLE_SPOTS_TAKEN = 6;

const KEY = "nyashii-academy-spots-taken-v1";

let taken = SAMPLE_SPOTS_TAKEN;
let loaded = false;
const listeners = new Set<() => void>();

/** Keeps a number inside 0..20. */
function clamp(n: number): number {
  return Math.min(pricing.discount.spots, Math.max(0, n));
}

function read(): number {
  try {
    const saved = Number.parseInt(window.localStorage.getItem(KEY) ?? "", 10);
    return Number.isNaN(saved) ? SAMPLE_SPOTS_TAKEN : clamp(saved);
  } catch {
    // Storage switched off (some private windows): the count just lasts for this visit.
    return taken;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  taken = read();
}

function set(next: number) {
  taken = clamp(next);
  try {
    window.localStorage.setItem(KEY, String(taken));
  } catch {
    // Private mode: the count still works for this visit.
  }
  listeners.forEach((l) => l());
}

/** Another tab of this site changed the count: follow it. */
function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== KEY) return;
  taken = read();
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  load();
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** How many discounted spots have been paid for. */
export function getSnapshot(): number {
  load();
  return taken;
}

/** The count the server writes into the page, before the browser has read its own. */
export function getServerSnapshot(): number {
  return SAMPLE_SPOTS_TAKEN;
}

export const spots = {
  /** How many discounted spots are still open. */
  left(): number {
    return pricing.discount.spots - getSnapshot();
  },
  /**
   * Takes one discounted spot. Call it only when a payment has been confirmed. Returns how many
   * spots are left afterwards.
   */
  confirmPaid(): number {
    set(getSnapshot() + 1);
    return pricing.discount.spots - taken;
  },
};
