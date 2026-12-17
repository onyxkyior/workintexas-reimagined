import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { ErrorSummary, Field } from "../components/Field";
import { getDraft, safeNext, setAccount, setDraft } from "../lib/store";

export const DEMO_SSN = "000-00-0000";
const STEPS = ["About you", "Where and what", "Identity", "Review and agree"] as const;

interface Draft { firstName: string; lastName: string; contact: string; zip: string; wants: string; ssnOk: boolean; agreed: boolean; }
const EMPTY: Draft = { firstName: "", lastName: "", contact: "", zip: "", wants: "", ssnOk: false, agreed: false };

function validate(step: number, d: Draft, ssn: string): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 1) {
    if (!d.firstName.trim()) e.firstName = "Enter your first name";
    if (!d.lastName.trim()) e.lastName = "Enter your last name";
    const c = d.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
    const isPhone = c.replace(/\D/g, "").length === 10;
    if (!isEmail && !isPhone) e.contact = "Enter an email address or a 10-digit mobile number";
  }
  if (step === 2 && !/^\d{5}$/.test(d.zip.trim())) e.zip = "Enter a 5-digit ZIP code";
  if (step === 3 && !d.ssnOk && ssn.trim() !== DEMO_SSN) e.ssn = `This concept only accepts the demo number ${DEMO_SSN}. Do not enter a real number.`;
  if (step === 4 && !d.agreed) e.agreed = "Check the box to confirm you have read the notices";
  return e;
}

export function Register() {
  const [params, setParams] = useSearchParams();
  const nav = useNavigate();
  const next = safeNext(params.get("next"));
  const step = Math.min(Math.max(Number(params.get("step")) || 1, 1), 4);
  const [d, setD] = useState<Draft>(() => ({ ...EMPTY, ...(getDraft<Draft>() ?? {}) }));
  const [ssn, setSsn] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [noSsn, setNoSsn] = useState(false);

  const set = (patch: Partial<Draft>) => setD((old) => ({ ...old, ...patch }));
  const goStep = (n: number) => {
    const p = new URLSearchParams(params); p.set("step", String(n)); setParams(p); setErrors({});
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(step, d, ssn);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const saved = step === 3 ? { ...d, ssnOk: true } : d;
    setD(saved);
    setSsn(""); // never kept, even the demo value
    if (step < 4) { setDraft(saved); goStep(step + 1); return; }
    setAccount({ firstName: saved.firstName, lastName: saved.lastName, contact: saved.contact, zip: saved.zip });
    setDraft(null);
    nav(next === "/" ? "/account?new=1" : next, { state: { created: true } });
  }

  const stepTitle = STEPS[step - 1];
  return (
    <Page title={`Create an account, step ${step} of 4`}>
      <p className="eyebrow">Create an account</p>
      <H1>Step {step} of 4: {stepTitle}</H1>
      <ol className="steps" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} className={i + 1 < step ? "done" : i + 1 === step ? "current" : ""} aria-current={i + 1 === step ? "step" : undefined}>
            <span className="visually-hidden">{i + 1 < step ? "Completed: " : i + 1 === step ? "Current: " : "Not started: "}</span>{s}
          </li>
        ))}
      </ol>
      {step === 1 && <p>About 5 minutes in total (concept estimate, not measured). Your progress is kept if you leave and come back in this browser.</p>}
      <ErrorSummary errors={errors} />

      <form onSubmit={submit} noValidate>
        {step === 1 && <>
          <Field id="firstName" label="First name" autoComplete="given-name" type="text" value={d.firstName} error={errors.firstName} onChange={(e) => set({ firstName: e.target.value })} />
          <Field id="lastName" label="Last name" autoComplete="family-name" type="text" value={d.lastName} error={errors.lastName} onChange={(e) => set({ lastName: e.target.value })} />
          <Field id="contact" label="Email or mobile number" hint="We'll use this to send job alerts and account notices." type="text" autoComplete="email" value={d.contact} error={errors.contact} onChange={(e) => set({ contact: e.target.value })} />
        </>}

        {step === 2 && <>
          <Field id="zip" label="ZIP code" hint="Used to show jobs near you and to find your nearest workforce center." type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={d.zip} error={errors.zip} onChange={(e) => set({ zip: e.target.value })} />
          <Field id="wants" label="What kind of job do you want? (optional)" hint="For example: warehouse, medical assistant, data analyst" type="text" value={d.wants} onChange={(e) => set({ wants: e.target.value })} />
        </>}

        {step === 3 && <>
          <div className="alert">
            <h2>Why we ask for your Social Security number</h2>
            <p>Texas uses it to confirm who you are and to link this account to unemployment benefits if you file a claim. It is never shown to employers.</p>
            <p className="hint">Concept note: this wording is a placeholder. The real reason and protections must come from Texas Workforce Commission policy.</p>
          </div>
          {d.ssnOk ? <p>Identity step done. <button type="button" className="btn-link" onClick={() => set({ ssnOk: false })}>Enter it again</button></p> :
            <Field id="ssn" label="Social Security number" hint={`Demo only: type ${DEMO_SSN}. Never enter a real number in this concept.`} type="text" inputMode="numeric" autoComplete="off" value={ssn} error={errors.ssn} onChange={(e) => setSsn(e.target.value)} />}
          <p><button type="button" className="btn-link" aria-expanded={noSsn} onClick={() => setNoSsn(!noSsn)}>I don't have a Social Security number</button></p>
          {noSsn && <div className="alert"><p>Concept note: the right path for people without a Social Security number depends on state and federal rules and is not designed here.</p></div>}
        </>}

        {step === 4 && <>
          <h2>Check your details</h2>
          <dl className="facts">
            <div><dt>Name</dt><dd>{d.firstName} {d.lastName} <button type="button" className="btn-link" onClick={() => goStep(1)}>Change<span className="visually-hidden"> name</span></button></dd></div>
            <div><dt>Email or mobile</dt><dd>{d.contact} <button type="button" className="btn-link" onClick={() => goStep(1)}>Change<span className="visually-hidden"> email or mobile</span></button></dd></div>
            <div><dt>ZIP code</dt><dd>{d.zip} <button type="button" className="btn-link" onClick={() => goStep(2)}>Change<span className="visually-hidden"> ZIP code</span></button></dd></div>
            <div><dt>Job you want</dt><dd>{d.wants || "Not given"}</dd></div>
          </dl>
          <h2>Notices in plain words</h2>
          <ul>
            <li>Equal opportunity: you can't be treated differently because of race, color, religion, sex, national origin, age, disability, political views or citizenship. You can file a complaint if you are.</li>
            <li>Your information is used to run job services and, if you file one, your unemployment claim.</li>
          </ul>
          <details><summary>Read the full notices</summary><p className="hint">Concept note: the full legal text would appear here, unchanged. Which notices must be shown in full needs a legal check.</p></details>
          <div className={errors.agreed ? "field field-error" : "field"}>
            {errors.agreed && <p className="error-text" id="agreed-error">{errors.agreed}</p>}
            <div className="checkbox">
              <input id="agreed" type="checkbox" checked={d.agreed} aria-describedby={errors.agreed ? "agreed-error" : undefined} onChange={(e) => set({ agreed: e.target.checked })} />
              <label htmlFor="agreed">I have read the notices</label>
            </div>
          </div>
        </>}

        <div className="actions">
          {step > 1 && <button type="button" className="btn btn-outline" onClick={() => goStep(step - 1)}>Back</button>}
          <button type="submit" className="btn">{step < 4 ? "Continue" : "Create account"}</button>
        </div>
      </form>
      {step === 1 && <p>Already have an account? <Link to={`/sign-in?next=${encodeURIComponent(next)}`}>Sign in</Link></p>}
      <p className="hint">Hiring? Employer accounts are separate and out of scope for this concept.</p>
    </Page>
  );
}
