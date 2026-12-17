import { describe, expect, it } from "vitest";
import { readFilters, resolvePlace, search, writeFilters } from "./search";
import { safeNext } from "./store";

describe("search", () => {
  it("round-trips filters through the URL so searches can be shared", () => {
    const f = { q: "data analyst", where: "Dallas", remote: true, payListed: true, schedule: "Full-time" as const, posted: "7" as const };
    expect(readFilters(writeFilters(f))).toEqual(f);
  });
  it("matches the place as typed and asks only when unclear", () => {
    expect(resolvePlace("dallas, tx").city).toBe("Dallas");
    expect(resolvePlace("Dalas")).toEqual({ city: null, suggestions: ["Dallas"] });
    expect(resolvePlace("").city).toBeNull();
  });
  it("filters by keyword, place and pay", () => {
    const base = readFilters(new URLSearchParams());
    const hits = search({ ...base, q: "analyst", where: "Dallas" });
    expect(hits.every((j) => j.city === "Dallas")).toBe(true);
    expect(search({ ...base, payListed: true }).every((j) => j.pay)).toBe(true);
  });
  it("only returns to paths inside the app", () => {
    expect(safeNext("/jobs/1001/apply")).toBe("/jobs/1001/apply");
    expect(safeNext("//evil.example")).toBe("/");
    expect(safeNext("https://evil.example")).toBe("/");
  });
});
