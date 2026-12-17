import { CITIES, JOBS, type Job } from "../data/jobs";

export interface Filters {
  q: string;
  where: string;
  remote: boolean;
  payListed: boolean;
  schedule: "" | "Full-time" | "Part-time";
  posted: "" | "3" | "7";
}

export function readFilters(p: URLSearchParams): Filters {
  const schedule = p.get("schedule");
  const posted = p.get("posted");
  return {
    q: p.get("q") ?? "",
    where: p.get("where") ?? "",
    remote: p.get("remote") === "1",
    payListed: p.get("pay") === "1",
    schedule: schedule === "Full-time" || schedule === "Part-time" ? schedule : "",
    posted: posted === "3" || posted === "7" ? posted : "",
  };
}

export function writeFilters(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.where) p.set("where", f.where);
  if (f.remote) p.set("remote", "1");
  if (f.payListed) p.set("pay", "1");
  if (f.schedule) p.set("schedule", f.schedule);
  if (f.posted) p.set("posted", f.posted);
  return p;
}

/** Returns the matching city, or suggestions when the place is unclear. Never guesses silently. */
export function resolvePlace(input: string): { city: string | null; suggestions: string[] } {
  const v = input.trim().toLowerCase().replace(/,?\s*(tx|texas)$/, "").trim();
  if (!v) return { city: null, suggestions: [] };
  const exact = CITIES.find((c) => c.toLowerCase() === v);
  if (exact) return { city: exact, suggestions: [] };
  const partial = CITIES.filter((c) => c.toLowerCase().startsWith(v.slice(0, 3)));
  return { city: null, suggestions: partial.slice(0, 3) };
}

export function search(f: Filters): Job[] {
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const { city } = resolvePlace(f.where);
  return JOBS.filter((job) => {
    const text = `${job.title} ${job.employer} ${job.occupation} ${job.summary}`.toLowerCase();
    if (words.length && !words.every((w) => text.includes(w))) return false;
    if (city && job.city !== city && !(f.remote && job.remote)) return false;
    if (f.remote && !job.remote) return false;
    if (f.payListed && !job.pay) return false;
    if (f.schedule && job.schedule !== f.schedule) return false;
    if (f.posted && job.postedDaysAgo > Number(f.posted)) return false;
    return true;
  }).sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
}

export function postedLabel(days: number): string {
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}
