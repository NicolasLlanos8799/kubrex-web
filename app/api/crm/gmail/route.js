import { getMember } from "../../../../lib/crm";
import { googleEnabled } from "../../../../lib/google";
import { deleteMailConnection, mailConnection } from "../../../../lib/mail";

const fail = (status, code) => Response.json({ code }, { status });

export async function GET() {
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");
  if (!me.admin) return fail(403, "permission-denied");
  const connection = await mailConnection();
  return Response.json({ available: googleEnabled(), email: connection?.email ?? null }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request) {
  if (request.headers.get("x-crm") !== "1") return fail(403, "permission-denied");
  const me = await getMember();
  if (!me?.admin) return fail(403, "permission-denied");
  await deleteMailConnection();
  return Response.json({ ok: true });
}
