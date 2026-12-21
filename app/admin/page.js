import ClearLoading from "../components/ClearLoading";
import LogoutButton from "../components/LogoutButton";
import { requireRole } from "../../lib/auth";
import { sql } from "../../lib/db";
import InviteTeacherForm from "./InviteTeacherForm";

export const metadata = { title: "Panel de administración | KUBREX", robots: { index: false } };

export default async function AdminPage() {
  const user = await requireRole("admin");
  const teachers = await sql`
    SELECT id, name, email, created_at FROM users WHERE role = 'profesor' AND active = true ORDER BY name
  `;

  return (
    <main className="auth-page auth-page--panel">
      <ClearLoading />
      <div className="auth-card auth-card--wide">
        <h1>Hola, {user.name}</h1>
        <p className="auth-lead">Acá va a ir el panel de administración (CRM).</p>

        <h2>Invitar profesor</h2>
        <InviteTeacherForm />

        <h2>Profesores activos ({teachers.length})</h2>
        {teachers.length === 0 ? (
          <p className="auth-lead">Todavía no hay profesores.</p>
        ) : (
          <ul className="auth-list">
            {teachers.map((t) => (
              <li key={t.id}><strong>{t.name}</strong> <span>{t.email}</span></li>
            ))}
          </ul>
        )}

        <LogoutButton />
      </div>
    </main>
  );
}
