import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { CopyLink } from "../components/CopyLink";
import { findJob } from "../data/jobs";
import { formatPay, hourlyEquivalent } from "../lib/pay";
import { postedLabel } from "../lib/search";
import { getAccount, getSaved, toggleSaved } from "../lib/store";
import { NotFound } from "./NotFound";
import { FitCheck } from "../components/FitCheck";

export function JobPage() {
  const { id = "" } = useParams();
  const job = findJob(id);
  const [saved, setSaved] = useState(() => getSaved().includes(id));
  const [leaving, setLeaving] = useState(false);
  if (!job) return <NotFound />;

  const hourly = hourlyEquivalent(job.pay);
  const signedIn = !!getAccount();
  const applyPath = `/jobs/${job.id}/apply`;

  return (
    <Page title={`${job.title}, ${job.employer}`}>
      <p><Link to="/jobs">Back to search</Link></p>
      <H1>{job.title}</H1>
      <p className="lead">{job.employer}, {job.city}</p>

      <dl className="facts">
        <div><dt>Pay</dt><dd>{formatPay(job.pay)}{hourly && <><br /><span className="hint">{hourly}, based on 2,080 hours a year</span></>}</dd></div>
        <div><dt>Schedule</dt><dd>{job.schedule}</dd></div>
        <div><dt>Location</dt><dd>{job.city}{job.remote ? ", remote allowed" : ""}</dd></div>
        <div><dt>How to apply</dt><dd>{job.applyMethod === "here" ? "Apply on this site" : "On the employer's website"}</dd></div>
        <div><dt>Occupation</dt><dd>{job.occupation}</dd></div>
        <div><dt>Posted</dt><dd>{postedLabel(job.postedDaysAgo)}</dd></div>
      </dl>

      <div className="actions">
        {job.applyMethod === "here" ? (
          <Link className="btn" to={signedIn ? applyPath : `/register?next=${encodeURIComponent(applyPath)}`}>Apply here</Link>
        ) : (
          <button type="button" className="btn" onClick={() => setLeaving(true)}>Apply on employer site</button>
        )}
        <button type="button" className="btn btn-outline" aria-pressed={saved} onClick={() => setSaved(toggleSaved(job.id))}>
          {saved ? "Saved" : "Save job"}
        </button>
        <CopyLink label="Copy link to this job" />
      </div>
      <p role="status" className="hint">{saved ? "Saved on this device. Find it under Saved jobs." : ""}</p>
      {!signedIn && job.applyMethod === "here" && <p className="hint">You'll need an account to apply here. You'll come back to this job after.</p>}

      {leaving && (
        <div className="alert alert-warn" role="alert">
          <p>On a real site this button would open the employer's application page. This concept stops here and does not open any outside site.</p>
          <p><button type="button" className="btn-link" onClick={() => setLeaving(false)}>OK</button></p>
        </div>
      )}

      <h2>About the job</h2>
      <p>{job.summary}</p>
      <h2>What you'll do</h2>
      <ul>{job.duties.map((d) => <li key={d}>{d}</li>)}</ul>
      <h2>What you need</h2>
      <ul>{job.requirements.map((d) => <li key={d}>{d}</li>)}</ul>
      <FitCheck job={job} />
    </Page>
  );
}
