"use client";

import type { ReactNode } from "react";
import { useSpots } from "@/hooks/use-spots";

/**
 * Shows what is inside it only while a discounted spot is still open: a sentence offering the
 * discount, the rule about locking a spot. Once all the spots are taken it shows `fallback`
 * instead (nothing, unless one is given).
 */
export default function WhileDiscount({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const { open } = useSpots();
  return open ? children : fallback;
}
