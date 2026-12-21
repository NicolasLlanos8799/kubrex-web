"use client";

import { useActionState } from "react";
import { acceptInvitation } from "../../actions/auth";

export default function InviteForm({ token }) {
  const [state, action, pending] = useActionState(acceptInvitation.bind(null, token), undefined);

  return (
    <form action={action} className="auth-form" noValidate>
      <label htmlFor="password">Contraseña (mínimo 8 caracteres)</label>
      <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />

      <label htmlFor="confirm">Repetir contraseña</label>
      <input id="confirm" name="confirm" type="password" autoComplete="new-password" required minLength={8} />

      {state?.error && <p className="auth-error" role="alert">{state.error}</p>}

      <button type="submit" className="auth-button" disabled={pending}>
        {pending ? "Creando cuenta…" : "Crear mi cuenta"}
      </button>
    </form>
  );
}
