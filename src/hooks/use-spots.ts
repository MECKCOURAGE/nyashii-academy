"use client";

import { useSyncExternalStore } from "react";
import { pricing } from "@/data/pricing";
import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/spots-store";

/**
 * The discount counter, kept in step with lib/spots-store.ts: how many of the discounted spots
 * are taken, how many are left, and whether the discount is still open. On the server (and until
 * the browser has read its own count) it shows the starting number.
 */
export function useSpots() {
  const taken = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const total = pricing.discount.spots;
  const left = Math.max(0, total - taken);
  return { total, taken, left, open: left > 0 };
}
