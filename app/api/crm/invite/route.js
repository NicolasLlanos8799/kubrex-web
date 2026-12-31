import { getMember } from "../../../../lib/crm";
import { sql } from "../../../../lib/db";
import { mailConnection, sendMail } from "../../../../lib/mail";

const fail = (status, code) => Response.json({ code }, { status });

// Manda por email la invitación de alguien cargado en Equipo. El destinatario y
// el texto salen de la base: desde la pantalla sólo llega el id.
export async function POST(request) {
  if (request.headers.get("x-crm") !== "1") return fail(403, "permission-denied");
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");
  if (!me.admin) return fail(403, "permission-denied");
  if (!(await mailConnection())) return fail(503, "sin-correo");

  const { id } = (await request.json().catch(() => null)) ?? {};
  if (typeof id !== "string") return fail(400, "invalid_argument");
  const [row] = await sql`SELECT data FROM crm_docs WHERE collection = 'invitados' AND id = ${id}`;
  if (!row?.data.email) return fail(404, "no-existe");
  const invite = row.data;

  let sede = "Kubrex (casa central)";
  if (invite.sede && invite.sede !== "kubrex") {
    const [franchise] = await sql`SELECT data FROM crm_docs WHERE collection = 'franquicias' AND id = ${invite.sede}`;
    sede = `Kubrex ${franchise?.data.ciudad || ""}`.trim();
  }

  try {
    await sendMail({
      to: invite.email,
      subject: "Tu acceso a la plataforma de Kubrex",
      text: `Hola ${invite.nombre || ""}, te sumamos a la plataforma comercial de Kubrex como ${String(invite.funcion || "Vendedor").toLowerCase()} de ${sede}.

Entrá desde este link con "Entrar con Google" (${invite.email}):
${request.nextUrl.origin}/login

Desde ahí cargás tus obras, ves tus comisiones y las tareas de tu sede.`,
    });
  } catch (error) {
    console.error("Invitación por email:", error.message);
    return fail(502, "no-enviado");
  }
  return Response.json({ ok: true });
}
