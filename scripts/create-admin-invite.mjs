// Genera el link de activación de un administrador (no se pasan contraseñas por chat).
// Uso: DATABASE_URL=... node scripts/create-admin-invite.mjs "Nombre" email@dominio.com
import { createHash, randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const [name, rawEmail] = process.argv.slice(2);
if (!process.env.DATABASE_URL || !name || !rawEmail) {
  console.error('Uso: DATABASE_URL=... node scripts/create-admin-invite.mjs "Nombre" email@dominio.com');
  process.exit(1);
}
const email = rawEmail.trim().toLowerCase();
const sql = neon(process.env.DATABASE_URL);
const token = randomBytes(32).toString("base64url");
const tokenHash = createHash("sha256").update(token).digest("hex");

await sql`
  INSERT INTO invitations (token_hash, email, name, role, expires_at)
  VALUES (${tokenHash}, ${email}, ${name}, 'admin', now() + interval '7 days')
`;
const base = process.env.SITE_URL ?? "http://localhost:3000";
console.log(`Link de activación para ${email} (7 días, un solo uso):\n${base}/invitacion/${token}`);
