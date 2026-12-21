import ClearLoading from "../components/ClearLoading";
import LogoutButton from "../components/LogoutButton";
import { requireRole } from "../../lib/auth";

export const metadata = { title: "Panel del profesor | KUBREX", robots: { index: false } };

export default async function ProfesorPage() {
  const user = await requireRole("profesor");

  return (
    <main className="auth-page auth-page--panel">
      <ClearLoading />
      <div className="auth-card auth-card--wide">
        <h1>Hola, {user.name}</h1>
        <p className="auth-lead">Acá va a ir el panel del profesor (CRM).</p>
        <LogoutButton />
      </div>
    </main>
  );
}
