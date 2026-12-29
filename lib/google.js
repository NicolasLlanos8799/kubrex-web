import "server-only";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { sql } from "./db";

export const googleEnabled = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
export const STATE_COOKIE = "kubrex_oauth_state";

const jwks = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));

// Cambia el código que devuelve Google por la identidad verificada de la persona.
export async function googleIdentity(code, redirectUri) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      code, redirect_uri: redirectUri, grant_type: "authorization_code",
      client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google respondió ${res.status}`);
  const { id_token } = await res.json();
  const { payload } = await jwtVerify(id_token, jwks, {
    audience: process.env.GOOGLE_CLIENT_ID,
    issuer: ["https://accounts.google.com", "accounts.google.com"],
  });
  if (!payload.email || payload.email_verified !== true) throw new Error("Email sin verificar");
  return { email: payload.email.toLowerCase(), name: payload.name || payload.email };
}

// Devuelve el usuario que puede entrar con ese email, o null. Sólo entra quien ya fue dado de alta.
export async function userForEmail({ email, name }) {
  const [existing] = await sql`SELECT id, role, active FROM users WHERE email = ${email}`;
  if (existing) return existing.active ? existing : null;

  // Invitación por link (así se crea el primer administrador) o alta desde Equipo en el CRM.
  const [invitation] = await sql`
    SELECT name, role FROM invitations
    WHERE email = ${email} AND used_at IS NULL AND expires_at > now()
    ORDER BY created_at DESC LIMIT 1
  `;
  const [listed] = await sql`
    SELECT data->>'nombre' AS name FROM crm_docs WHERE collection = 'invitados' AND data->>'email' = ${email} LIMIT 1
  `;
  if (!invitation && !listed) return null;

  // La contraseña queda inutilizable: esta cuenta entra con Google.
  const [created] = await sql`
    INSERT INTO users (email, name, password_hash, role)
    VALUES (${email}, ${invitation?.name || listed?.name || name}, '!google', ${invitation?.role ?? "profesor"})
    ON CONFLICT (email) DO NOTHING
    RETURNING id, role
  `;
  if (created) await sql`UPDATE invitations SET used_at = now() WHERE email = ${email} AND used_at IS NULL`;
  return created ?? null;
}
