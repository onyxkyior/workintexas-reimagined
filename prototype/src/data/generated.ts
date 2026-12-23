// About 900 more synthetic jobs, built the same way every time from a fixed seed,
// so the concept is tested at a realistic size. All employers and jobs are made up.
import { CITIES, type Job, type Pay, type Schedule } from "./jobs";

let seed = 20261217;
const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: readonly T[]) => a[Math.floor(rand() * a.length)];

const PREFIX = ["Example", "Sample", "Demo", "Placeholder", "Test"] as const;
const KIND = ["Health Partners", "Logistics Co.", "Retail Group", "County Services", "Energy Inc.", "Utilities", "School District",
  "Building Trades", "Insurance Agency", "Manufacturing", "Foods", "Bank", "Hotels", "Clinic", "Construction", "Software", "Transit"] as const;

interface Role { title: string; occupation: string; pay: [number, number, "hour" | "year"]; reqs: string[]; duties: string[]; }
const ROLES: Role[] = [
  { title: "Data Analyst", occupation: "Data Scientists and Analysts", pay: [55000, 85000, "year"], reqs: ["SQL", "A spreadsheet tool", "Clear writing"], duties: ["Build reports", "Clean data", "Answer data questions"] },
  { title: "Marketing Analyst", occupation: "Market Research Analysts", pay: [52000, 80000, "year"], reqs: ["Excel", "Marketing reporting", "Presentation skills"], duties: ["Report campaign results", "Track customer trends"] },
  { title: "Business Intelligence Analyst", occupation: "Data Scientists and Analysts", pay: [70000, 105000, "year"], reqs: ["SQL", "Tableau or Power BI"], duties: ["Build dashboards", "Train users"] },
  { title: "Customer Service Representative", occupation: "Customer Service Representatives", pay: [14, 20, "hour"], reqs: ["Customer service experience", "Bilingual Spanish is a plus"], duties: ["Answer calls", "Solve account issues"] },
  { title: "Warehouse Associate", occupation: "Laborers and Material Movers", pay: [15, 20, "hour"], reqs: ["Able to lift 50 pounds"], duties: ["Pick and pack orders", "Load trucks"] },
  { title: "Medical Assistant", occupation: "Medical Assistants", pay: [17, 23, "hour"], reqs: ["Medical assistant certificate", "CPR"], duties: ["Take vital signs", "Update records"] },
  { title: "Registered Nurse", occupation: "Registered Nurses", pay: [33, 48, "hour"], reqs: ["Texas RN license", "CPR"], duties: ["Care for patients", "Chart care"] },
  { title: "Administrative Assistant", occupation: "Secretaries and Administrative Assistants", pay: [32000, 45000, "year"], reqs: ["Office software", "Typing"], duties: ["Manage calendars", "Greet visitors"] },
  { title: "Truck Driver (CDL-A)", occupation: "Heavy and Tractor-Trailer Truck Drivers", pay: [52000, 78000, "year"], reqs: ["CDL-A", "Clean driving record"], duties: ["Deliver loads", "Inspect the truck"] },
  { title: "Electrician Apprentice", occupation: "Electricians", pay: [16, 22, "hour"], reqs: ["Driver's license"], duties: ["Assist electricians", "Attend classes"] },
  { title: "Software Developer", occupation: "Software Developers", pay: [85000, 135000, "year"], reqs: ["Python or JavaScript", "Git"], duties: ["Write and test code", "Fix bugs"] },
  { title: "Teacher Aide", occupation: "Teaching Assistants", pay: [14, 18, "hour"], reqs: ["High school diploma"], duties: ["Support classroom teachers"] },
  { title: "Accounting Clerk", occupation: "Bookkeeping and Accounting Clerks", pay: [38000, 50000, "year"], reqs: ["Excel", "Attention to detail"], duties: ["Enter invoices", "Reconcile accounts"] },
  { title: "Line Cook", occupation: "Cooks, Restaurant", pay: [14, 18, "hour"], reqs: ["Food handler card"], duties: ["Prepare food", "Keep the kitchen clean"] },
  { title: "Project Coordinator", occupation: "Project Management Specialists", pay: [50000, 70000, "year"], reqs: ["Office software", "Organized writing"], duties: ["Track schedules", "Run meetings"] },
];

const round = (n: number, per: "hour" | "year") => per === "hour" ? Math.round(n * 4) / 4 : Math.round(n / 500) * 500;

export function generateJobs(count: number): Job[] {
  seed = 20261217;
  const out: Job[] = [];
  for (let i = 0; i < count; i++) {
    const r = pick(ROLES);
    const [lo, hi, per] = r.pay;
    const min = round(lo + rand() * (hi - lo) * 0.6, per);
    const roll = rand();
    const pay: Pay = roll < 0.18 ? null : roll < 0.5 ? { min, per } : { min, max: round(min + (hi - lo) * 0.25, per), per };
    const schedule: Schedule = r.pay[2] === "hour" && rand() < 0.35 ? "Part-time" : "Full-time";
    out.push({
      id: String(2000 + i), title: r.title, employer: `${pick(PREFIX)} ${pick(KIND)}`, city: pick(CITIES),
      remote: /Analyst|Developer|Coordinator/.test(r.title) && rand() < 0.35, schedule, pay, occupation: r.occupation,
      postedDaysAgo: Math.floor(rand() * 30), applyMethod: rand() < 0.5 ? "here" : "employer",
      summary: `${r.title} role with a made-up employer, for demonstration only.`, duties: r.duties, requirements: r.reqs,
    });
  }
  return out;
}
