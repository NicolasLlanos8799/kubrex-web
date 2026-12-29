import { sql } from "../../../../lib/db";
import { getMember } from "../../../../lib/crm";

// Vercel no acepta cuerpos de más de 4,5 MB. Las fotos se achican en el navegador antes de subir.
const MAX_BYTES = 4 * 1024 * 1024;
const fail = (status, code) => Response.json({ code }, { status });

// El tipo se decide por el contenido, no por lo que diga el navegador.
function detect(b) {
  const head = b.subarray(0, 12).toString("latin1");
  if (head.startsWith("%PDF-")) return "application/pdf";
  if (head.startsWith("\x89PNG")) return "image/png";
  if (head.startsWith("\xff\xd8\xff")) return "image/jpeg";
  if (head.startsWith("GIF8")) return "image/gif";
  if (head.startsWith("RIFF") && head.slice(8) === "WEBP") return "image/webp";
  return null;
}

export async function POST(request) {
  if (request.headers.get("x-crm") !== "1") return fail(403, "permission-denied");
  const me = await getMember();
  if (!me) return fail(401, "sin-sesion");
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return fail(413, "too_large");
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length > MAX_BYTES) return fail(413, "too_large");
  const type = detect(bytes);
  if (!type) return fail(400, "invalid_argument");

  const [file] = await sql`
    INSERT INTO crm_files (owner_id, content_type, bytes)
    VALUES (${me.id}, ${type}, decode(${bytes.toString("base64")}, 'base64'))
    RETURNING id
  `;
  return Response.json({ id: `/api/crm/files/${file.id}`, contentType: type });
}
