import "server-only";
import { createHash } from "node:crypto";
import { sql } from "./db";

export const hashToken = (token) => createHash("sha256").update(token).digest("hex");

export async function findValidInvitation(token) {
  const rows = await sql`
    SELECT id, email, name, role FROM invitations
    WHERE token_hash = ${hashToken(token)} AND used_at IS NULL AND expires_at > now()
  `;
  return rows[0] ?? null;
}
