"use client";

import { useActionState, useState } from "react";
import { inviteTeacher } from "../actions/auth";

export default function InviteTeacherForm() {
  const [state, action, pending] = useActionState(inviteTeacher, undefined);
  const [copied, setCopied] = useState(false);
  const fullLink = state?.link ? `${window.location.origin}${state.link}` : "";

  async function copy() {
    await navigator.clipboard.writeText(fullLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <form action={action} className="auth-form" noValidate>
        <label htmlFor="name">Nombre</label>
        <input id="name" name="name" type="text" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        {state?.error && <p className="auth-error" role="alert">{state.error}</p>}

        <button type="submit" className="auth-button" disabled={pending}>
          {pending ? "Generando…" : "Generar invitación"}
        </button>
      </form>

      {state?.link && (
        <div className="auth-invite" role="status">
          <p>Link para {state.email} (vale 7 días, un solo uso):</p>
          <input readOnly value={fullLink} onFocus={(e) => e.target.select()} />
          <button type="button" className="auth-button auth-button--ghost" onClick={copy}>
            {copied ? "Copiado" : "Copiar link"}
          </button>
        </div>
      )}
    </div>
  );
}
