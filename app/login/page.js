import { redirect } from "next/navigation";
import ClearLoading from "../components/ClearLoading";
import Wordmark from "../components/Wordmark";
import { getCurrentUser, HOME_BY_ROLE } from "../../lib/auth";
import LoginForm from "./LoginForm";

export const metadata = { title: "Ingresar | KUBREX", robots: { index: false } };

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect(HOME_BY_ROLE[user.role] ?? "/");

  return (
    <main className="auth-page">
      <ClearLoading />
      <div className="auth-card">
        <a href="/" className="auth-brand" aria-label="KUBREX, inicio"><Wordmark label="KUBREX" /></a>
        <h1>Ingresar</h1>
        <p className="auth-lead">Acceso para administradores y profesores.</p>
        <LoginForm />
      </div>
    </main>
  );
}
