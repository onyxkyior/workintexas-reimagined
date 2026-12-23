import type { Job } from "../data/jobs";

// Plain keyword match. No AI: the same input always gives the same answer,
// and every point of the score can be traced to a word.
const SKILLS = [
  "sql", "python", "r", "excel", "spreadsheet", "tableau", "power bi", "dashboard", "dashboards", "a/b test",
  "analytics", "marketing", "reports", "reporting", "data", "bilingual", "spanish", "cpr", "certificate",
  "typing", "customer service", "office software", "driver's license", "writing", "presentation", "lift",
];

export function skillsIn(text: string): string[] {
  const t = ` ${text.toLowerCase().replace(/[^a-z0-9/'+ ]/g, " ")} `;
  return SKILLS.filter((s) => t.includes(` ${s} `));
}

export interface Fit { matched: string[]; missing: string[]; }

export function fit(job: Job, resume: string): Fit {
  const wanted = [...new Set(skillsIn(`${job.requirements.join(" ")} ${job.duties.join(" ")}`))];
  const have = new Set(skillsIn(resume));
  return { matched: wanted.filter((w) => have.has(w)), missing: wanted.filter((w) => !have.has(w)) };
}
