"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { sql } from "../../lib/db";
import { createSession, destroySession } from "../../lib/session";
import { HOME_BY_ROLE, requireRole } from "../../lib/auth";
import { createInvitation, findValidInvitation } from "../../lib/invitations";

// Hash falso para igualar el tiempo de respuesta cuando el email no existe.
const DUMMY_HASH = bcrypt.hashSync("kubrex-dummy-password", 12);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(_state, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!EMAIL_RE.test(email) || !password) return { error: "Ingresá tu email y contraseña." };

  const rows = await sql`
    SELECT id, role, password_hash FROM users WHERE email = ${email} AND active = true
  `;
  const user = rows[0];
  const ok = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) return { error: "Email o contraseña incorrectos." };

  await createSession(user);
  redirect(HOME_BY_ROLE[user.role] ?? "/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}

export async function acceptInvitation(token, _state, formData) {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres." };
  if (password !== confirm) return { error: "Las contraseñas no coinciden." };

  const invitation = await findValidInvitation(token);
  if (!invitation) return { error: "La invitación venció o ya fue usada. Pedí una nueva." };

  const hash = await bcrypt.hash(password, 12);

  // Marca la invitación como usada primero: si dos pedidos llegan a la vez, solo uno gana.
  const claimed = await sql`
    UPDATE invitations SET used_at = now()
    WHERE id = ${invitation.id} AND used_at IS NULL AND expires_at > now()
    RETURNING id
  `;
  if (claimed.length === 0) return { error: "La invitación venció o ya fue usada. Pedí una nueva." };

  const created = await sql`
    INSERT INTO users (email, name, password_hash, role)
    VALUES (${invitation.email}, ${invitation.name}, ${hash}, ${invitation.role})
    ON CONFLICT (email) DO NOTHING
    RETURNING id, role
  `;
  if (created.length === 0) return { error: "Ya existe una cuenta con ese email." };

  await createSession(created[0]);
  redirect(HOME_BY_ROLE[created[0].role]);
}

// Solo admins: genera un link de invitación para un profesor.
export async function inviteTeacher(_state, formData) {
  const admin = await requireRole("admin");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (name.length < 2) return { error: "Ingresá el nombre." };
  if (!EMAIL_RE.test(email)) return { error: "El email no es válido." };

  const existing = await sql`SELECT 1 FROM users WHERE email = ${email}`;
  if (existing.length > 0) return { error: "Ya existe un usuario con ese email." };

  const token = await createInvitation({ email, name, role: "profesor", invitedBy: admin.id });
  return { link: `/invitacion/${token}`, email };
}
