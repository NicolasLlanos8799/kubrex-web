import { COLLECTIONS, Denied, getMember, snapshot, write } from "../../../lib/crm";

const MAX_BYTES = 200_000;
const fail = (status, code) => Response.json({ code }, { status });

export async function GET() {
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");
  return Response.json(await snapshot(me), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request) {
  // Un sitio ajeno no puede mandar este encabezado sin permiso del navegador.
  if (request.headers.get("x-crm") !== "1") return fail(403, "permission-denied");
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");

  const text = await request.text();
  if (text.length > MAX_BYTES) return fail(413, "too_large");
  let change;
  try { change = JSON.parse(text); } catch { return fail(400, "invalid_argument"); }
  const { op, collection, id, data } = change ?? {};
  const validData = data && typeof data === "object" && !Array.isArray(data);
  if (!["set", "update", "delete"].includes(op) || !COLLECTIONS.includes(collection)
      || typeof id !== "string" || !/^[\w-]{1,80}$/.test(id) || (op !== "delete" && !validData)) {
    return fail(400, "invalid_argument");
  }

  try {
    await write(me, change);
  } catch (error) {
    if (error instanceof Denied) return fail(403, "permission-denied");
    throw error;
  }
  return Response.json({ ok: true });
}
