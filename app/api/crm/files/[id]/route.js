import { sql } from "../../../../../lib/db";
import { getMember } from "../../../../../lib/crm";

export async function GET(_request, { params }) {
  // Cualquier persona del equipo puede ver los adjuntos.
  const me = await getMember();
  if (!me) return new Response("Ingresá para ver el archivo.", { status: 401 });
  const { id } = await params;
  const notFound = () => new Response("No encontrado.", { status: 404 });
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) return notFound();
  const [file] = await sql`SELECT content_type, encode(bytes, 'base64') AS body FROM crm_files WHERE id = ${id}`;
  if (!file) return notFound();
  return new Response(Buffer.from(file.body, "base64"), {
    headers: {
      "Content-Type": file.content_type,
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
