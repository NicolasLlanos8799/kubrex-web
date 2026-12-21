import ClearLoading from "../../components/ClearLoading";
import Wordmark from "../../components/Wordmark";
import { findValidInvitation } from "../../../lib/invitations";
import InviteForm from "./InviteForm";

export const metadata = { title: "Activar cuenta | KUBREX", robots: { index: false } };

export default async function InvitationPage({ params }) {
  const { token } = await params;
  const invitation = await findValidInvitation(token);

  return (
    <main className="auth-page">
      <ClearLoading />
      <div className="auth-card">
        <a href="/" className="auth-brand" aria-label="KUBREX, inicio"><Wordmark label="KUBREX" /></a>
        {invitation ? (
          <>
            <h1>Hola, {invitation.name}</h1>
            <p className="auth-lead">Elegí una contraseña para activar tu cuenta ({invitation.email}).</p>
            <InviteForm token={token} />
          </>
        ) : (
          <>
            <h1>Invitación no válida</h1>
            <p className="auth-lead">El link venció o ya fue usado. Pedile a un administrador que te envíe uno nuevo.</p>
            <a href="/login" className="auth-link">Ir a ingresar</a>
          </>
        )}
      </div>
    </main>
  );
}
