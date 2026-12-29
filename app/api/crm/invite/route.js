import { sql } from "../../../../lib/db";
import { getMember } from "../../../../lib/crm";
import { createInvitation } from "../../../../lib/invitations";

const fail = (status, code) => Response.json({ code }, { status });

// Link para que una persona dada de alta en Equipo cree su contraseña.
export async function POST(request) {
  if (request.headers.get("x-crm") !== "1") return fail(403, "permission-denied");
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");
  if (!me.admin) return fail(403, "permission-denied");

  const { id } = await request.json().catch(() => ({}));
  const rows = await sql`SELECT data FROM crm_docs WHERE collection = 'invitados' AND id = ${String(id ?? "")}`;
  const person = rows[0]?.data;
  if (!person?.email) return fail(404, "not-found");

  const origin = request.nextUrl.origin;
  const email = String(person.email).trim().toLowerCase();
  const existing = await sql`SELECT 1 FROM users WHERE email = ${email}`;
  if (existing.length > 0) return Response.json({ link: `${origin}/login`, existing: true });

  await sql`DELETE FROM invitations WHERE email = ${email} AND used_at IS NULL`;
  const token = await createInvitation({ email, name: person.nombre || email, role: "profesor", invitedBy: me.id });
  return Response.json({ link: `${origin}/invitacion/${token}`, existing: false });
}
