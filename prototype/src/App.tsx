import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Results } from "./pages/Results";
import { JobPage } from "./pages/JobPage";
import { Register } from "./pages/Register";
import { SignIn } from "./pages/SignIn";
import { Apply } from "./pages/Apply";
import { Saved } from "./pages/Saved";
import { Account } from "./pages/Account";
import { NotFound } from "./pages/NotFound";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="jobs" element={<Results />} />
        <Route path="jobs/:id" element={<JobPage />} />
        <Route path="jobs/:id/apply" element={<Apply />} />
        <Route path="register" element={<Register />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="saved" element={<Saved />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
