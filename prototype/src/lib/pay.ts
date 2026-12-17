import type { Pay } from "../data/jobs";

// Standard full-time year: 40 hours x 52 weeks.
export const HOURS_PER_YEAR = 2080;

const money = (n: number, cents: boolean) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });

export function toHourly(annual: number): number {
  return Math.round((annual / HOURS_PER_YEAR) * 100) / 100;
}

/** Pay as the employer posted it, in plain words. */
export function formatPay(pay: Pay): string {
  if (!pay) return "Pay not listed";
  const cents = pay.per === "hour";
  const range = pay.max ? `${money(pay.min, cents)} to ${money(pay.max, cents)}` : money(pay.min, cents);
  return `${range} a${pay.per === "hour" ? "n hour" : " year"}`;
}

/** Hourly equivalent for yearly pay, so people can compare. Correct math, labeled as an estimate. */
export function hourlyEquivalent(pay: Pay): string | null {
  if (!pay || pay.per !== "year") return null;
  const lo = money(toHourly(pay.min), true);
  return pay.max ? `About ${lo} to ${money(toHourly(pay.max), true)} an hour` : `About ${lo} an hour`;
}
