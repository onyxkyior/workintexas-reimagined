import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { resolvePlace, writeFilters, type Filters } from "../lib/search";

const EMPTY: Filters = { q: "", where: "", remote: false, payListed: false, schedule: "", posted: "" };

export function SearchForm({ initial, compact }: { initial?: Filters; compact?: boolean }) {
  const nav = useNavigate();
  const [q, setQ] = useState(initial?.q ?? "");
  const [where, setWhere] = useState(initial?.where ?? "");
  const [suggest, setSuggest] = useState<string[] | null>(null);

  function go(place: string) {
    const base = initial ?? EMPTY;
    nav(`/jobs?${writeFilters({ ...base, q: q.trim(), where: place }).toString()}`);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const typed = where.trim();
    if (!typed) return go("");
    const { city, suggestions } = resolvePlace(typed);
    if (city) { setSuggest(null); return go(city); }
    setSuggest(suggestions);
  }

  return (
    <form role="search" aria-label="Job search" onSubmit={submit} className={compact ? "search search-compact" : "search"}>
      <div className="search-row">
        <div className="field">
          <label htmlFor="q">What</label>
          <span className="hint" id="q-hint">Job title, skill or employer</span>
          <input id="q" type="search" aria-describedby="q-hint" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className={suggest ? "field field-error" : "field"}>
          <label htmlFor="where">Where</label>
          <span className="hint" id="where-hint">Texas city. Leave blank for all of Texas.</span>
          <input id="where" type="text" autoComplete="address-level2" aria-describedby={suggest ? "where-hint where-help" : "where-hint"}
            aria-invalid={suggest ? true : undefined} value={where} onChange={(e) => { setWhere(e.target.value); setSuggest(null); }} />
        </div>
        <div className="search-submit"><button className="btn" type="submit">Search jobs</button></div>
      </div>
      {suggest && (
        <div id="where-help" className="alert alert-warn" role="alert">
          <p>We couldn't find "{where}" in our list of Texas cities.</p>
          {suggest.length > 0 && (
            <p>Did you mean{" "}
              {suggest.map((s, i) => (
                <span key={s}>{i > 0 && (i === suggest.length - 1 ? " or " : ", ")}
                  <button type="button" className="btn-link" onClick={() => { setWhere(s); setSuggest(null); go(s); }}>{s}</button></span>
              ))}?
            </p>
          )}
          <p><button type="button" className="btn-link" onClick={() => { setWhere(""); setSuggest(null); go(""); }}>Search all of Texas instead</button></p>
        </div>
      )}
    </form>
  );
}
