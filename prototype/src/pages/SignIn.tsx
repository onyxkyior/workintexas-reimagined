import { useNavigate, useSearchParams } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { safeNext, setAccount } from "../lib/store";

export function SignIn() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const next = safeNext(params.get("next"));
  return (
    <Page title="Sign in">
      <H1>Sign in</H1>
      <div className="alert"><p>This concept has no passwords and keeps no accounts. Use the demo person to see the signed-in flow.</p></div>
      <button type="button" className="btn" onClick={() => { setAccount({ firstName: "Sam", lastName: "Sample", contact: "sam@example.com", zip: "75201" }); nav(next); }}>
        Continue as demo person
      </button>
    </Page>
  );
}
