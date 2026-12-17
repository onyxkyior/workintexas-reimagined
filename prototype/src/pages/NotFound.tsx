import { Link } from "react-router-dom";
import { H1, Page } from "../components/Layout";

export function NotFound() {
  return (
    <Page title="Page not found">
      <H1>We can't find that page</H1>
      <p>The job may have closed, or the link may be mistyped.</p>
      <p><Link className="btn" to="/jobs">Search jobs</Link></p>
    </Page>
  );
}
