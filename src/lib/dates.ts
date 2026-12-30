/*
 * Dates as people in Nigeria write them: day, month, year. Adapted from CareTracker's date picker.
 * Written out by hand rather than with Intl so the server and the browser always agree.
 */

/** The furthest back a date of birth can go, in years. */
export const OLDEST_AGE = 100;

const pad = (n: number, length = 2) => String(n).padStart(length, "0");

/** 14/03/1998 */
export const formatDate = (date: Date) => `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;

/** 1998-03-14, the form a server or a database expects. */
export const isoDate = (date: Date) => `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/**
 * Reads dd/mm/yyyy or yyyy-mm-dd, with / - or . between the parts. Answers null for anything that
 * is not a real day, so 31/02/1998 is refused instead of quietly becoming the 3rd of March.
 */
export function parseDate(text: string): Date | null {
  const parts = text.trim().split(/[/.-]/);
  if (parts.length !== 3 || parts.some((part) => !/^\d+$/.test(part))) return null;

  const [a, b, c] = parts.map(Number);
  const [year, month, day] = parts[0].length === 4 ? [a, b, c] : [c, b, a];
  const date = new Date(year, month - 1, day);

  const real = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return real ? date : null;
}

/**
 * Puts the slashes in as a date is typed, because a phone's number keypad often has none: 14031
 * becomes 14/03/1. A date that already has its own separators is left alone.
 */
export function addSlashes(text: string): string {
  const parts = /^(\d{2})\/?(\d{1,2})(?:\/?(\d{1,4}))?$/.exec(text);
  if (!parts) return text;
  return parts.slice(1).filter(Boolean).join("/");
}
