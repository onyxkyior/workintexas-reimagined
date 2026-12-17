import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { getAccount, setAccount } from "../lib/store";

export function Account() {
  const account = getAccount();
  const [params] = useSearchParams();
  const nav = useNavigate();
  if (!account) return (
    <Page title="Your account"><H1>Your account</H1><p>You're not signed in. <Link to="/sign-in?next=/account">Sign in</Link> or <Link to="/register">create an account</Link>.</p></Page>
  );
  return (
    <Page title="Your account">
      <H1>Hi, {account.firstName}</H1>
      {params.get("new") && <div className="alert alert-success"><p>Your account is set up. Next: find a job to apply for.</p></div>}
      <p><Link className="btn" to={`/jobs?where=`}>Find jobs</Link></p>
      <p className="hint">The signed-in home was not part of this concept's 3 flows.</p>
      <button type="button" className="btn-link" onClick={() => { setAccount(null); nav("/"); }}>Sign out</button>
    </Page>
  );
}
