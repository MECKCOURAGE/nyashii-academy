"use client";

import { useState } from "react";
import { verify } from "@/data/verify";

/** How long "Copied" shows before the button offers to copy again. */
const DONE_MS = 2400;

/** A small text button that copies `text` (a Certificate ID) and says whether it worked. */
export default function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<keyof typeof verify.copy>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      window.setTimeout(() => setState("idle"), DONE_MS);
    } catch {
      // No clipboard here (an old browser, or the page is not on https): say so and leave it.
      setState("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="caption-1 -mx-3 cursor-pointer rounded-full px-3 py-1.5 font-semibold transition-colors duration-300 ease-weighted hover:bg-leather/10"
    >
      <span aria-live="polite">
        {verify.copy[state]}
      </span>
    </button>
  );
}
