import { useState, type FormEvent } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { findJob } from "../data/jobs";
import { getAccount } from "../lib/store";
import { NotFound } from "./NotFound";

export function Apply() {
  const { id = "" } = useParams();
  const job = findJob(id);
  const account = getAccount();
  const [sent, setSent] = useState(false);
  const [note, setNote] = useState("");
  if (!job || job.applyMethod !== "here") return <NotFound />;
  if (!account) return <Navigate to={`/register?next=${encodeURIComponent(`/jobs/${id}/apply`)}`} replace />;

  function submit(e: FormEvent) { e.preventDefault(); setSent(true); }

  if (sent) return (
    <Page title="Application ready">
      <H1>Application ready for {job.employer}</H1>
      <div className="alert alert-success"><p>In a real site your application would now go to {job.employer}. In this concept nothing was sent.</p></div>
      <p><Link className="btn" to="/jobs">Search more jobs</Link></p>
    </Page>
  );

  return (
    <Page title={`Apply: ${job.title}`}>
      <p><Link to={`/jobs/${job.id}`}>Back to the job</Link></p>
      <H1>Apply for {job.title}</H1>
      <p>{job.employer} will see your name, contact and the note below.</p>
      <dl className="facts">
        <div><dt>Name</dt><dd>{account.firstName} {account.lastName}</dd></div>
        <div><dt>Contact</dt><dd>{account.contact}</dd></div>
      </dl>
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="note">Note to the employer (optional)</label>
          <span className="hint" id="note-hint">A sentence or two on why you fit.</span>
          <textarea id="note" aria-describedby="note-hint" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        <button type="submit" className="btn">Send application</button>
      </form>
    </Page>
  );
}
