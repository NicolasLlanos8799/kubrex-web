import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sql } from "./db";
import { readSession } from "./session";

export const HOME_BY_ROLE = { admin: "/admin", profesor: "/profesor" };

// Usuario actual, validado contra la base (así una baja o cambio de rol aplica de inmediato).
export const getCurrentUser = cache(async () => {
  const session = await readSession();
  if (!session) return null;
  const rows = await sql`
    SELECT id, email, name, role FROM users WHERE id = ${session.userId} AND active = true
  `;
  return rows[0] ?? null;
});

export async function requireRole(role) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== role) redirect(HOME_BY_ROLE[user.role] ?? "/login");
  return user;
}
