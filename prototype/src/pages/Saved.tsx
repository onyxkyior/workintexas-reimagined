import { Link } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { JobCard } from "../components/JobCard";
import { findJob, type Job } from "../data/jobs";
import { getSaved } from "../lib/store";

export function Saved() {
  const jobs = getSaved().map(findJob).filter((j): j is Job => !!j);
  return (
    <Page title="Saved jobs">
      <H1>Saved jobs</H1>
      <p className="hint">Saved on this device only. In a full version, signing in would keep them on every device.</p>
      {jobs.length === 0 ? <p>No saved jobs yet. <Link to="/jobs">Search jobs</Link> and choose "Save job".</p>
        : <ul className="cards">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</ul>}
    </Page>
  );
}
