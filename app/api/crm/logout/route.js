import { destroySession } from "../../../../lib/session";

export async function POST(request) {
  if (request.headers.get("x-crm") !== "1") return new Response(null, { status: 403 });
  await destroySession();
  return new Response(null, { status: 204 });
}
