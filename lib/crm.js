import "server-only";
import { sql } from "./db";
import { getCurrentUser } from "./auth";

// Colecciones del CRM. Quién ve y quién cambia cada una se decide acá, en el servidor.
export const COLLECTIONS = ["obras", "arquitectos", "franquicias", "tareas", "aprobaciones", "pagos", "equipo", "invitados", "config"];

const pick = (data, keys) => Object.fromEntries(keys.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));
const today = () => new Date().toISOString().slice(0, 10);

// Crea o actualiza la ficha de equipo de quien entra. Los datos de la invitación
// (función, sede, teléfono) los vincula la pantalla, igual que en el CRM original.
async function ensureMember(user) {
  const rol = user.role === "admin" ? "Administrador" : "Vendedor";
  const rows = await sql`SELECT data FROM crm_docs WHERE collection = 'equipo' AND id = ${user.id}`;
  if (rows.length > 0) {
    const me = rows[0].data;
    if (me.ultima === today() && me.rol === rol) return;
    await sql`UPDATE crm_docs SET data = data || ${JSON.stringify({ ultima: today(), rol })}::jsonb, updated_at = now()
              WHERE collection = 'equipo' AND id = ${user.id}`;
    return;
  }
  const me = { alta: today(), ultima: today(), rol, activo: true, zona: "" };
  await sql`INSERT INTO crm_docs (collection, id, data) VALUES ('equipo', ${user.id}, ${JSON.stringify(me)}::jsonb)
            ON CONFLICT (collection, id) DO NOTHING`;
}

// Usuario del CRM, o null si no hay sesión válida.
export async function getMember() {
  const user = await getCurrentUser();
  if (!user) return null;
  await ensureMember(user);
  return { id: user.id, email: user.email, name: user.name, admin: user.role === "admin" };
}

async function loadAll() {
  const rows = await sql`SELECT collection, id, data FROM crm_docs`;
  const all = Object.fromEntries(COLLECTIONS.map((c) => [c, new Map()]));
  for (const r of rows) all[r.collection]?.set(r.id, r.data);
  return all;
}

// Lectura, como en el CRM original: el equipo ve todo; de las invitaciones, cada uno sólo la suya.
function visible(me, all) {
  if (me.admin) return all;
  return { ...all, invitados: new Map([...all.invitados].filter(([, d]) => d.email === me.email)) };
}

export async function snapshot(me) {
  const data = visible(me, await loadAll());
  const users = await sql`SELECT id, name, email FROM users`;
  return {
    me,
    profiles: Object.fromEntries(users.map((u) => [u.id, { name: u.name, email: u.email }])),
    data: Object.fromEntries(Object.entries(data).map(([c, m]) => [c, [...m].map(([id, d]) => ({ id, data: d }))])),
  };
}

// Lo que carga todo el equipo.
const TEAM = ["obras", "arquitectos", "franquicias", "tareas"];

export class Denied extends Error {}

// ¿Puede esta persona hacer el cambio? Son las reglas del CRM original.
function authorize(me, { op, collection, id, data }, current) {
  if (me.admin || TEAM.includes(collection)) return;
  // Su propia ficha: puede completarla, pero no activarse ni desactivarse.
  const activo = op === "set" || "activo" in data ? data.activo : current?.activo;
  if (collection === "equipo" && id === me.id && op !== "delete" && current && activo === current.activo) return;
  // El resto (aprobaciones, pagos, ajustes, altas) es de los administradores.
  throw new Denied();
}

export async function write(me, change) {
  const { op, collection, id, data = {} } = change;
  const all = await loadAll();
  const found = all[collection].get(id);
  if (op === "update" && !found) throw new Denied();
  authorize(me, { op, collection, id, data }, found);

  if (op === "delete") {
    await sql`DELETE FROM crm_docs WHERE collection = ${collection} AND id = ${id}`;
    if (collection === "invitados" && found?.email) {
      await sql`DELETE FROM invitations WHERE email = ${found.email} AND used_at IS NULL`;
    }
    return;
  }
  const json = JSON.stringify(data);
  if (op === "set") {
    // Una sola invitación por email: volver a cargar a alguien reemplaza la anterior.
    if (collection === "invitados" && data.email) {
      await sql`DELETE FROM crm_docs WHERE collection = 'invitados' AND data->>'email' = ${data.email} AND id <> ${id}`;
    }
    await sql`INSERT INTO crm_docs (collection, id, data) VALUES (${collection}, ${id}, ${json}::jsonb)
              ON CONFLICT (collection, id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
  } else {
    // Marcar a alguien inactivo le cierra el acceso. A los administradores no, como en el original.
    if (collection === "equipo" && typeof data.activo === "boolean") {
      await sql`UPDATE users SET active = ${data.activo} WHERE id::text = ${id} AND role <> 'admin'`;
    }
    await sql`UPDATE crm_docs SET data = data || ${json}::jsonb, updated_at = now()
              WHERE collection = ${collection} AND id = ${id}`;
  }
}
