"use client";

import { useSyncExternalStore } from "react";

/*
 * The "q" part of the address (/verify?q=Okafor): what the Verify page is searching for. Keeping
 * it in the address means a search can be shared as a link, and coming back from a graduate's
 * page returns to the same results.
 */

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Back and forward change the address without telling anyone else.
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

/** What the address asks for, or null when it asks for nothing. */
function read(): string | null {
  return new URLSearchParams(window.location.search).get("q");
}

/** Writes the words into the address, in place of whatever was searched for before. */
function write(query: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("q", query);
  window.history.replaceState(null, "", url);
  listeners.forEach((listener) => listener());
}

/**
 * The search in the address, and a function that changes it. On the server (and until the
 * browser has read its own address) there is no search.
 */
export function useAddressQuery(): [string | null, (query: string) => void] {
  const query = useSyncExternalStore(subscribe, read, () => null);
  return [query, write];
}
