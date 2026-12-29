import ClearLoading from "./ClearLoading";
import Wordmark from "./Wordmark";

/* Pantallas de ingreso y activación: foto a la izquierda, formulario a la derecha. */
export default function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <ClearLoading />
      <aside className="auth-visual">
        <a href="/" className="auth-brand" aria-label="KUBREX, inicio"><Wordmark label="KUBREX" /></a>
        <div className="auth-claim">
          <p className="auth-claim-title">Alta resistencia.</p>
          <p className="auth-claim-sub">Con poliurea</p>
        </div>
      </aside>
      <section className="auth-side">
        <div className="auth-card">{children}</div>
        <a href="/" className="auth-back">← Volver a la web</a>
      </section>
    </main>
  );
}
