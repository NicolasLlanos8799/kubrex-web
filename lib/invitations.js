import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { sql } from "./db";

export const INVITATION_DAYS = 7;

export const hashToken = (token) => createHash("sha256").update(token).digest("hex");

// Crea una invitación y devuelve el token en claro (solo se guarda su hash).
export async function createInvitation({ email, name, role, invitedBy = null }) {
  const token = randomBytes(32).toString("base64url");
  await sql`
    INSERT INTO invitations (token_hash, email, name, role, invited_by, expires_at)
    VALUES (${hashToken(token)}, ${email}, ${name}, ${role}, ${invitedBy},
            now() + make_interval(days => ${INVITATION_DAYS}))
  `;
  return token;
}

export async function findValidInvitation(token) {
  const rows = await sql`
    SELECT id, email, name, role FROM invitations
    WHERE token_hash = ${hashToken(token)} AND used_at IS NULL AND expires_at > now()
  `;
  return rows[0] ?? null;
}
