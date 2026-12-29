import ClearLoading from "./ClearLoading";
import Wordmark from "./Wordmark";

/* Pantallas de ingreso y activación: una tarjeta centrada. */
export default function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <ClearLoading />
      <div className="auth-card">
        <a href="/" className="auth-brand" aria-label="KUBREX, inicio"><Wordmark label="KUBREX" /></a>
        {children}
      </div>
      <a href="/" className="auth-back">← Volver a la web</a>
    </main>
  );
}
