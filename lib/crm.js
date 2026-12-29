import "server-only";
import { sql } from "./db";
import { getCurrentUser } from "./auth";

// Colecciones del CRM. Quién ve y quién cambia cada una se decide acá, en el servidor.
export const COLLECTIONS = ["obras", "arquitectos", "franquicias", "tareas", "aprobaciones", "pagos", "equipo", "invitados", "config"];

const pick = (data, keys) => Object.fromEntries(keys.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));
const today = () => new Date().toISOString().slice(0, 10);

// Crea o actualiza la ficha de equipo de quien entra, con los datos que cargó el administrador.
async function ensureMember(user) {
  const rol = user.role === "admin" ? "Administrador" : "Vendedor";
  const rows = await sql`SELECT data FROM crm_docs WHERE collection = 'equipo' AND id = ${user.id}`;
  if (rows.length > 0) {
    const me = rows[0].data;
    if (me.ultima === today() && me.rol === rol) return me;
    const patch = { ultima: today(), rol };
    await sql`UPDATE crm_docs SET data = data || ${JSON.stringify(patch)}::jsonb, updated_at = now()
              WHERE collection = 'equipo' AND id = ${user.id}`;
    return { ...me, ...patch };
  }
  const inv = await sql`SELECT id, data FROM crm_docs WHERE collection = 'invitados' AND data->>'email' = ${user.email} LIMIT 1`;
  const i = inv[0]?.data;
  const me = {
    alta: today(), ultima: today(), rol, activo: true, zona: "",
    funcion: i?.funcion || (user.role === "admin" ? "Administrador" : "Vendedor"),
    sede: i?.sede || "kubrex", telefono: i?.telefono || "", nombreInv: i?.nombre || user.name,
    ...(inv[0] ? { invite: inv[0].id } : {}),
  };
  await sql`INSERT INTO crm_docs (collection, id, data) VALUES ('equipo', ${user.id}, ${JSON.stringify(me)}::jsonb)
            ON CONFLICT (collection, id) DO NOTHING`;
  return me;
}

// Usuario del CRM, o null si no hay sesión válida.
export async function getMember() {
  const user = await getCurrentUser();
  if (!user) return null;
  const ficha = await ensureMember(user);
  const admin = user.role === "admin";
  return {
    id: user.id, email: user.email, name: user.name, admin,
    crew: !admin && ficha.funcion === "Cuadrilla",
    sede: ficha.sede || "kubrex",
  };
}

async function loadAll() {
  const rows = await sql`SELECT collection, id, data FROM crm_docs`;
  const all = Object.fromEntries(COLLECTIONS.map((c) => [c, new Map()]));
  for (const r of rows) all[r.collection]?.set(r.id, r.data);
  return all;
}

const owns = (me, d) => d.vendedor === me.id || d.creadoPor === me.id;
const seesTask = (me, d) => d.asignado === me.id || d.creadoPor === me.id || (me.crew && !d.asignado && (d.sede || "kubrex") === me.sede);

// Lo que cada persona puede leer: { coleccion: Map(id -> datos) }.
function visible(me, all) {
  if (me.admin) return all;
  const out = Object.fromEntries(COLLECTIONS.map((c) => [c, new Map()]));
  const copy = (c, test, shape = (d) => d) => {
    for (const [id, d] of all[c]) if (test(d, id)) out[c].set(id, shape(d, id));
  };
  copy("config", () => true);
  copy("tareas", (d) => seesTask(me, d));
  copy("equipo", () => true, (d, id) => (id === me.id ? d : pick(d, ["funcion", "sede", "activo", "nombreInv"])));
  copy("franquicias", () => true, (d) => (owns(me, d) && !me.crew ? d : pick(d, ["ciudad", "pais", "estado", "sinBono"])));

  if (me.crew) {
    // La cuadrilla sólo recibe las obras de sus tareas, sin montos.
    const linked = new Set([...out.tareas.values()].map((t) => t.obra).filter(Boolean));
    copy("obras", (_, id) => linked.has(id), (d) => pick(d, ["cliente", "ciudad", "pais", "tipo", "estado"]));
    return out;
  }
  copy("obras", (d) => owns(me, d));
  const refs = new Set([...out.obras.values()].map((o) => o.arquitecto).filter(Boolean));
  copy("arquitectos", (d, id) => owns(me, d) || refs.has(id));
  copy("aprobaciones", (d) => d.vendedor === me.id);
  copy("pagos", (d) => d.vendedor === me.id);
  return out;
}

export async function snapshot(me) {
  const data = visible(me, await loadAll());
  const users = await sql`SELECT id, name FROM users`;
  return {
    me,
    names: Object.fromEntries(users.map((u) => [u.id, u.name])),
    data: Object.fromEntries(Object.entries(data).map(([c, m]) => [c, [...m].map(([id, d]) => ({ id, data: d }))])),
  };
}

export async function canReadFile(me, fileId) {
  if (me.admin) return true;
  const own = await sql`SELECT 1 FROM crm_files WHERE id = ${fileId} AND owner_id = ${me.id}`;
  if (own.length > 0) return true;
  // Si no es propio, tiene que estar adjunto a un registro que la persona pueda ver.
  const data = visible(me, await loadAll());
  return Object.values(data).some((m) => [...m.values()].some((d) => JSON.stringify(d).includes(fileId)));
}

export class Denied extends Error {}

// ¿Puede esta persona hacer el cambio? Devuelve los datos a guardar.
function authorize(me, { op, collection, data }, current, all) {
  if (me.admin) return data;
  const deny = () => { throw new Denied(); };

  if (collection === "tareas") {
    if (current && !seesTask(me, current)) deny();
    if (op === "delete") return current?.creadoPor === me.id ? data : deny();
    if (!current) return op === "set" ? { ...data, creadoPor: me.id, ...(me.crew ? { sede: me.sede } : {}) } : deny();
    const { creadoPor, ...rest } = data;
    return op === "set" ? { ...rest, creadoPor: current.creadoPor } : rest;
  }

  if (collection === "obras" && me.crew) {
    // Único cambio de la cuadrilla sobre una obra: darla por terminada desde su tarea.
    const linked = [...all.tareas.entries()].some(([, t]) => t.obra === current?.id && seesTask(me, t));
    const onlyFinish = op === "update" && data.estado === "terminada" && Object.keys(data).every((k) => k === "estado" || k === "actualizado");
    return current && linked && onlyFinish && ["cerrada", "en_ejecucion"].includes(current.estado) ? data : deny();
  }

  if ((collection === "obras" || collection === "arquitectos") && !me.crew) {
    if (op === "delete") deny();
    if (!current) return op === "set" ? { ...data, vendedor: me.id, creadoPor: me.id } : deny();
    if (!owns(me, current)) deny();
    const { vendedor, creadoPor, ...rest } = data;
    const keep = pick(current, ["vendedor", "creadoPor"]);
    return op === "set" ? { ...rest, ...keep } : rest;
  }

  return deny();
}

export async function write(me, change) {
  const { op, collection, id, data = {} } = change;
  const all = await loadAll();
  const found = all[collection].get(id);
  const current = found && { ...found, id };
  if (op === "update" && !found) throw new Denied();
  const clean = authorize(me, { op, collection, data }, current, all);

  if (op === "delete") {
    await sql`DELETE FROM crm_docs WHERE collection = ${collection} AND id = ${id}`;
    if (collection === "invitados" && found?.email) {
      await sql`DELETE FROM invitations WHERE email = ${found.email} AND used_at IS NULL`;
    }
    return;
  }
  const json = JSON.stringify(clean);
  if (op === "set") {
    await sql`INSERT INTO crm_docs (collection, id, data) VALUES (${collection}, ${id}, ${json}::jsonb)
              ON CONFLICT (collection, id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
  } else {
    // Marcar a alguien inactivo también le cierra el acceso al sitio. Nadie puede desactivarse a sí mismo.
    if (collection === "equipo" && typeof clean.activo === "boolean") {
      if (id === me.id && !clean.activo) throw new Denied();
      await sql`UPDATE users SET active = ${clean.activo} WHERE id::text = ${id}`;
    }
    await sql`UPDATE crm_docs SET data = data || ${json}::jsonb, updated_at = now()
              WHERE collection = ${collection} AND id = ${id}`;
  }
}
