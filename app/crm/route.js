import { readFile } from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/auth";

// El CRM es una sola página; sólo se entrega con sesión iniciada.
export async function GET() {
  if (!(await getCurrentUser())) redirect("/login");
  const html = await readFile(path.join(process.cwd(), "crm", "index.html"), "utf8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store" },
  });
}
