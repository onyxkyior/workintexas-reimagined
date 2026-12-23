import { useSearchParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { SearchForm } from "../components/SearchForm";
import { JobCard } from "../components/JobCard";
import { CopyLink } from "../components/CopyLink";
import { readFilters, search, writeFilters, type Filters } from "../lib/search";

export function Results() {
  const [params, setParams] = useSearchParams();
  const f = readFilters(params);
  const jobs = search(f);
  const PER = 20;
  const pages = Math.max(1, Math.ceil(jobs.length / PER));
  const page = Math.min(Math.max(Number(params.get("page")) || 1, 1), pages);
  const shown = jobs.slice((page - 1) * PER, page * PER);
  const goPage = (n: number) => { const p = writeFilters(f); if (n > 1) p.set("page", String(n)); setParams(p); };
  const update = (patch: Partial<Filters>) => setParams(writeFilters({ ...f, ...patch }));

  const what = f.q ? `"${f.q}"` : "All jobs";
  const where = f.where ? `in ${f.where}` : "in Texas";
  const title = `${what} ${where}`;

  return (
    <Page title={title}>
      <SearchForm key={params.toString()} initial={f} compact />
      <H1>{jobs.length.toLocaleString("en-US")} {jobs.length === 1 ? "job" : "jobs"}: {title}</H1>
      <div className="filters" role="group" aria-label="Filters">
        <button type="button" className="chip" aria-pressed={f.remote} onClick={() => update({ remote: !f.remote })}>Remote allowed</button>
        <button type="button" className="chip" aria-pressed={f.payListed} onClick={() => update({ payListed: !f.payListed })}>Pay listed</button>
        <label className="chip-select">
          <span className="visually-hidden">Schedule</span>
          <select value={f.schedule} onChange={(e) => update({ schedule: e.target.value as Filters["schedule"] })}>
            <option value="">Any schedule</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>
        </label>
        <label className="chip-select">
          <span className="visually-hidden">Date posted</span>
          <select value={f.posted} onChange={(e) => update({ posted: e.target.value as Filters["posted"] })}>
            <option value="">Any date</option>
            <option value="3">Last 3 days</option>
            <option value="7">Last 7 days</option>
          </select>
        </label>
      </div>
      <p><CopyLink label="Copy link to this search" /></p>
      {jobs.length === 0 ? (
        <div className="alert">
          <p>No jobs match all of these filters.</p>
          <p><button type="button" className="btn-link" onClick={() => setParams(writeFilters({ ...f, remote: false, payListed: false, schedule: "", posted: "" }))}>Clear filters</button></p>
        </div>
      ) : (
        <>
          <ul className="cards">{shown.map((j) => <JobCard key={j.id} job={j} />)}</ul>
          {pages > 1 && (
            <nav className="pager" aria-label="Pages of results">
              {page > 1 && <button type="button" className="btn btn-outline" onClick={() => goPage(page - 1)}>Previous page</button>}
              <span>Page {page} of {pages}</span>
              {page < pages && <button type="button" className="btn btn-outline" onClick={() => goPage(page + 1)}>Next page</button>}
            </nav>
          )}
        </>
      )}
    </Page>
  );
}
