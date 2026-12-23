import { useState, type FormEvent } from "react";
import type { Job } from "../data/jobs";
import { fit, type Fit } from "../lib/match";

export function FitCheck({ job }: { job: Job }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Fit | null>(null);
  function submit(e: FormEvent) { e.preventDefault(); setResult(fit(job, text)); }
  const total = result ? result.matched.length + result.missing.length : 0;
  return (
    <section aria-labelledby="fit-h">
      <h2 id="fit-h">Check your fit</h2>
      <p className="hint">Paste your resume text. It is checked in this browser by plain keyword matching and never sent anywhere.</p>
      <form onSubmit={submit}>
        <div className="field">
          <label htmlFor="resume">Resume text</label>
          <textarea id="resume" rows={5} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-outline">Check my fit</button>
      </form>
      <div role="status">
        {result && (total === 0 ? <p>This posting doesn't list skills we can match by keyword. Read the requirements above.</p> : <>
          <p><strong>You mention {result.matched.length} of {total} skills this job lists.</strong></p>
          {result.matched.length > 0 && <p>Found: {result.matched.join(", ")}</p>}
          {result.missing.length > 0 && <p>Not found: {result.missing.join(", ")}. If you have these, add them to your resume in the same words.</p>}
        </>)}
      </div>
    </section>
  );
}
