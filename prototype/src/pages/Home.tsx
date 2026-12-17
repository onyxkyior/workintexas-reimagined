import { Link } from "react-router-dom";
import { H1, Page } from "../components/Layout";
import { SearchForm } from "../components/SearchForm";

export function Home() {
  return (
    <Page title="Find a job in Texas">
      <H1>Find a job in Texas</H1>
      <p>Search without an account. Create one only when you want to apply here or keep saved jobs on every device.</p>
      <SearchForm />
      <h2>Need to register for unemployment work search?</h2>
      <p>Creating an account takes 4 short steps. You can stop and come back.</p>
      <p><Link className="btn btn-outline" to="/register">Create an account</Link></p>
    </Page>
  );
}
