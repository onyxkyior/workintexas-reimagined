import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";

const at = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });

describe("flows", () => {
  it("opens a job directly from its link (audit F2)", () => {
    at("/jobs/1003");
    expect(screen.getByRole("heading", { level: 1, name: "Junior Data Analyst" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("opens a shared search with its filters", () => {
    at("/jobs?q=analyst&where=Dallas");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/"analyst" in Dallas/);
  });

  it("asks inline when a place is unclear, without a pop-up (audit F7)", async () => {
    at("/");
    await userEvent.type(screen.getByLabelText("Where"), "Dalas");
    await userEvent.click(screen.getByRole("button", { name: "Search jobs" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Did you mean");
    expect(screen.getByRole("button", { name: "Dallas" })).toBeInTheDocument();
  });

  it("registers in 4 steps and returns to the job being applied for", async () => {
    at("/jobs/1003");
    await userEvent.click(screen.getByRole("link", { name: "Apply here" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Step 1 of 4");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Fix these 3");
    await userEvent.type(screen.getByLabelText("First name"), "Sam");
    await userEvent.type(screen.getByLabelText("Last name"), "Sample");
    await userEvent.type(screen.getByLabelText("Email or mobile number"), "sam@example.com");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.type(screen.getByLabelText("ZIP code"), "75201");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.type(screen.getByLabelText("Social Security number"), "123-45-6789");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getAllByText(/only accepts the demo number/).length).toBeGreaterThan(0);
    await userEvent.clear(screen.getByLabelText("Social Security number"));
    await userEvent.type(screen.getByLabelText("Social Security number"), "000-00-0000");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    await userEvent.click(screen.getByLabelText("I have read the notices"));
    await userEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Apply for Junior Data Analyst");
    expect(sessionStorage.getItem("wit-concept-account")).not.toContain("000-00-0000");
  });

  it("handles a realistic catalog with pages of 20", async () => {
    at("/jobs");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("943 jobs");
    expect(screen.getAllByRole("listitem").filter((li) => li.classList.contains("card"))).toHaveLength(20);
    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("Page 2 of 48")).toBeInTheDocument();
  });

  it("saves a job on the device", async () => {
    at("/jobs/1001");
    await userEvent.click(screen.getByRole("button", { name: "Save job" }));
    expect(screen.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  });
});
