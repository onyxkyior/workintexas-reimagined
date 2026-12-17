import { useEffect, useRef, type ReactNode } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { getAccount } from "../lib/store";

export function Layout() {
  const account = getAccount();
  const { pathname, search } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  // On each page change, move focus to the page heading so screen readers announce it.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    main.current?.querySelector<HTMLElement>("h1")?.focus();
  }, [pathname, search]);

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <div className="concept-banner" role="note">
        <p><strong>Unofficial design concept.</strong> Not affiliated with or endorsed by the Texas Workforce Commission or Geographic Solutions. Made-up jobs. Nothing you type is sent.</p>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" to="/">Texas Job Search <span className="hint" style={{ display: "inline" }}>concept</span></Link>
          <nav className="site-nav" aria-label="Main">
            <Link to="/jobs">Find jobs</Link>
            <Link to="/saved">Saved jobs</Link>
            {account ? <Link to="/account">{account.firstName}'s account</Link> : <Link to="/register">Create account</Link>}
          </nav>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <div className="wrap"><Outlet /></div>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>Independent redesign concept by Jessica Ogwuru for a portfolio case study. Built on U.S. Web Design System patterns.</p>
          <p>Employers: posting jobs is out of scope for this concept.</p>
        </div>
      </footer>
    </>
  );
}

export function Page({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => { document.title = `${title} | Texas Job Search concept`; }, [title]);
  return <>{children}</>;
}

export function H1({ children }: { children: ReactNode }) {
  return <h1 tabIndex={-1}>{children}</h1>;
}
