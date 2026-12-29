import { redirect } from "next/navigation";
import ClearLoading from "../components/ClearLoading";
import Wordmark from "../components/Wordmark";
import { getCurrentUser, HOME_BY_ROLE } from "../../lib/auth";
import { googleEnabled } from "../../lib/google";
import LoginForm from "./LoginForm";

const ERRORS = {
  "sin-alta": "Esa cuenta de Google no está dada de alta. Pedile a un administrador que te agregue con ese email.",
  google: "No se pudo ingresar con Google. Probá de nuevo.",
};

export const metadata = { title: "Ingresar | KUBREX", robots: { index: false } };

export default async function LoginPage({ searchParams }) {
  const user = await getCurrentUser();
  if (user) redirect(HOME_BY_ROLE[user.role] ?? "/");

  const error = ERRORS[(await searchParams).error];

  return (
    <main className="auth-page">
      <ClearLoading />
      <div className="auth-card">
        <a href="/" className="auth-brand" aria-label="KUBREX, inicio"><Wordmark label="KUBREX" /></a>
        <h1>Ingresar</h1>
        <p className="auth-lead">Acceso para el equipo de Kubrex.</p>
        {error && <p className="auth-error" role="alert">{error}</p>}
        {googleEnabled() && (
          <>
            <a href="/api/auth/google" className="auth-button auth-button--google">Entrar con Google</a>
            <p className="auth-divider">o con tu contraseña</p>
          </>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
