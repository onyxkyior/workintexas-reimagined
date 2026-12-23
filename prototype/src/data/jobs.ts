import { generateJobs } from "./generated";
// Synthetic demonstration data. Every employer, job and number here is made up.
export type PayPeriod = "hour" | "year";
export type Pay = { min: number; max?: number; per: PayPeriod } | null;
export type Schedule = "Full-time" | "Part-time";

export interface Job {
  id: string;
  title: string;
  employer: string;
  city: string;
  remote: boolean;
  schedule: Schedule;
  pay: Pay;
  occupation: string;
  postedDaysAgo: number;
  applyMethod: "here" | "employer";
  summary: string;
  duties: string[];
  requirements: string[];
}

export const CITIES = [
  "Austin", "Arlington", "Corpus Christi", "Dallas", "El Paso", "Fort Worth",
  "Houston", "Laredo", "Lubbock", "McAllen", "Plano", "San Antonio", "Tyler", "Waco",
];

const j = (o: Job) => o;

const HANDMADE: Job[] = [
  j({ id: "1001", title: "Data Analyst", employer: "Example Health Partners", city: "Dallas", remote: false, schedule: "Full-time",
    pay: { min: 62000, max: 74000, per: "year" }, occupation: "Data Scientists and Analysts", postedDaysAgo: 2, applyMethod: "here",
    summary: "Build weekly reports on clinic visits and help managers read them.",
    duties: ["Clean and join appointment data", "Build and update dashboards", "Answer data questions from clinic managers"],
    requirements: ["Bachelor's degree or 2 years of related work", "SQL and a spreadsheet tool", "Clear writing"] }),
  j({ id: "1002", title: "Marketing Data Analyst", employer: "Sample Retail Group", city: "Plano", remote: true, schedule: "Full-time",
    pay: { min: 125000, per: "year" }, occupation: "Market Research Analysts", postedDaysAgo: 5, applyMethod: "employer",
    summary: "Measure campaign results and recommend where to spend next quarter.",
    duties: ["Report campaign results each week", "Design simple A/B tests", "Present findings to the marketing team"],
    requirements: ["3 years in marketing analytics", "SQL", "A dashboard tool such as Tableau or Power BI"] }),
  j({ id: "1003", title: "Junior Data Analyst", employer: "Demo Logistics Co.", city: "Fort Worth", remote: false, schedule: "Full-time",
    pay: { min: 24, max: 28, per: "hour" }, occupation: "Data Scientists and Analysts", postedDaysAgo: 1, applyMethod: "here",
    summary: "Track shipments and flag late deliveries for the operations team.",
    duties: ["Update the daily shipment report", "Flag late loads", "Keep the carrier list current"],
    requirements: ["High school diploma or equivalent", "Spreadsheet skills", "Attention to detail"] }),
  j({ id: "1004", title: "Reporting Analyst", employer: "Placeholder County Services", city: "Dallas", remote: false, schedule: "Full-time",
    pay: null, occupation: "Management Analysts", postedDaysAgo: 9, applyMethod: "employer",
    summary: "Prepare monthly service reports for county leadership.",
    duties: ["Collect monthly numbers from each office", "Check them for errors", "Write a short summary"],
    requirements: ["Associate degree or 2 years of office experience", "Spreadsheet skills"] }),
  j({ id: "1005", title: "Customer Service Representative", employer: "Example Utilities", city: "Arlington", remote: false, schedule: "Full-time",
    pay: { min: 17.5, per: "hour" }, occupation: "Customer Service Representatives", postedDaysAgo: 3, applyMethod: "here",
    summary: "Help customers by phone with bills, start and stop service.",
    duties: ["Answer calls", "Set up payment plans", "Log each call"],
    requirements: ["High school diploma or equivalent", "Bilingual English and Spanish is a plus"] }),
  j({ id: "1006", title: "Warehouse Associate", employer: "Demo Logistics Co.", city: "Dallas", remote: false, schedule: "Part-time",
    pay: { min: 16, max: 18, per: "hour" }, occupation: "Laborers and Material Movers", postedDaysAgo: 0, applyMethod: "here",
    summary: "Pick, pack and load orders on evening shifts.",
    duties: ["Pick and pack orders", "Load trucks", "Keep work areas safe"],
    requirements: ["Able to lift 50 pounds", "Evening availability"] }),
  j({ id: "1007", title: "Medical Assistant", employer: "Example Health Partners", city: "Houston", remote: false, schedule: "Full-time",
    pay: { min: 19, max: 22, per: "hour" }, occupation: "Medical Assistants", postedDaysAgo: 4, applyMethod: "employer",
    summary: "Room patients, take vitals and keep records up to date.",
    duties: ["Take vital signs", "Prepare exam rooms", "Update patient records"],
    requirements: ["Medical assistant certificate", "CPR certification"] }),
  j({ id: "1008", title: "Business Intelligence Analyst", employer: "Sample Energy Inc.", city: "Houston", remote: true, schedule: "Full-time",
    pay: { min: 85000, max: 98000, per: "year" }, occupation: "Data Scientists and Analysts", postedDaysAgo: 6, applyMethod: "employer",
    summary: "Own the sales dashboards for the southern region.",
    duties: ["Build and maintain dashboards", "Write SQL for new reports", "Train users"],
    requirements: ["Bachelor's degree", "3 years with SQL and a BI tool"] }),
  j({ id: "1009", title: "Administrative Assistant", employer: "Placeholder School District", city: "San Antonio", remote: false, schedule: "Full-time",
    pay: { min: 36000, per: "year" }, occupation: "Secretaries and Administrative Assistants", postedDaysAgo: 12, applyMethod: "here",
    summary: "Support the front office of a middle school.",
    duties: ["Greet visitors", "Manage the calendar", "Order supplies"],
    requirements: ["High school diploma or equivalent", "Office software"] }),
  j({ id: "1010", title: "Electrician Apprentice", employer: "Example Building Trades", city: "Austin", remote: false, schedule: "Full-time",
    pay: { min: 18, per: "hour" }, occupation: "Electricians", postedDaysAgo: 2, applyMethod: "here",
    summary: "Paid apprenticeship with classroom training and work on job sites.",
    duties: ["Assist licensed electricians", "Run conduit and wire", "Attend weekly classes"],
    requirements: ["18 or older", "Valid driver's license"] }),
  j({ id: "1011", title: "Data Entry Clerk", employer: "Sample Insurance Agency", city: "Dallas", remote: true, schedule: "Part-time",
    pay: { min: 15, max: 17, per: "hour" }, occupation: "Data Entry Keyers", postedDaysAgo: 7, applyMethod: "here",
    summary: "Enter policy changes accurately from home, 20 hours a week.",
    duties: ["Enter policy changes", "Check entries against forms"],
    requirements: ["Typing speed of 40 words per minute or more", "Reliable internet"] }),
  j({ id: "1012", title: "Operations Analyst", employer: "Demo Airlines Services", city: "Fort Worth", remote: false, schedule: "Full-time",
    pay: { min: 70000, max: 82000, per: "year" }, occupation: "Operations Research Analysts", postedDaysAgo: 3, applyMethod: "employer",
    summary: "Study on-time performance and recommend schedule changes.",
    duties: ["Analyze delay data", "Model schedule options", "Brief the operations team"],
    requirements: ["Bachelor's degree in a quantitative field", "Python or R"] }),
];

export const JOBS: Job[] = [...HANDMADE, ...generateJobs(888)];

export function findJob(id: string): Job | undefined {
  return JOBS.find((x) => x.id === id);
}
