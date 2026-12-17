import { Link } from "react-router-dom";
import type { Job } from "../data/jobs";
import { formatPay, hourlyEquivalent } from "../lib/pay";
import { postedLabel } from "../lib/search";

export function JobCard({ job }: { job: Job }) {
  const hourly = hourlyEquivalent(job.pay);
  return (
    <li className="card">
      <h2 className="card-title"><Link to={`/jobs/${job.id}`}>{job.title}</Link></h2>
      <p className="card-meta">{job.employer}, {job.city}{job.remote ? " (remote allowed)" : ""}</p>
      <p className="card-pay"><strong>{formatPay(job.pay)}</strong>{hourly && <span className="hint">{hourly}</span>}</p>
      <p className="card-meta">{job.schedule} · {postedLabel(job.postedDaysAgo)}</p>
    </li>
  );
}
