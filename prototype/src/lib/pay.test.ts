import { describe, expect, it } from "vitest";
import { formatPay, hourlyEquivalent, toHourly } from "./pay";

describe("pay", () => {
  it("converts yearly pay to hourly correctly (audit F5: live site showed about $62.50 for $125,000)", () => {
    expect(toHourly(125000)).toBe(60.1);
    expect(hourlyEquivalent({ min: 125000, per: "year" })).toBe("About $60.10 an hour");
  });
  it("shows ranges and plain words when pay is missing", () => {
    expect(formatPay({ min: 62000, max: 74000, per: "year" })).toBe("$62,000 to $74,000 a year");
    expect(formatPay({ min: 17.5, per: "hour" })).toBe("$17.50 an hour");
    expect(formatPay(null)).toBe("Pay not listed");
    expect(hourlyEquivalent({ min: 24, per: "hour" })).toBeNull();
  });
});
