import { describe, expect, it } from "vitest";
import { findJob } from "../data/jobs";
import { fit } from "./match";

describe("keyword fit", () => {
  it("shows which words matched instead of a bare percent", () => {
    const r = fit(findJob("1001")!, "Built Tableau dashboards and wrote SQL for weekly reports.");
    expect(r.matched).toEqual(expect.arrayContaining(["sql", "dashboards"]));
    expect(r.missing).toContain("spreadsheet");
  });
  it("gives the same answer every time", () => {
    const job = findJob("1002")!;
    expect(fit(job, "SQL and Tableau")).toEqual(fit(job, "SQL and Tableau"));
  });
});
