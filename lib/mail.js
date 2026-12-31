import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { sql } from "./db";

// Los emails salen de la cuenta de Gmail que un administrador conecta desde el CRM.
// Sólo se pide permiso para enviar; no se puede leer el correo.
export const SEND_SCOPE = "https://www.googleapis.com/auth/gmail.send";
export const STATE_COOKIE = "kubrex_gmail_state";

// La conexión se guarda en crm_docs, en una colección que la pantalla no puede leer ni escribir
// (no está en COLLECTIONS). El permiso va cifrado.
const key = () => createHash("sha256").update(`gmail:${process.env.SESSION_SECRET}`).digest();

function encrypt(text) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64");
}

function decrypt(value) {
  const raw = Buffer.from(value, "base64");
  const decipher = createDecipheriv("aes-256-gcm", key(), raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
}

export async function mailConnection() {
  const [row] = await sql`SELECT data FROM crm_docs WHERE collection = 'sistema' AND id = 'gmail'`;
  return row?.data ?? null;
}

export async function saveMailConnection(email, refreshToken) {
  const data = JSON.stringify({ email, token: encrypt(refreshToken) });
  await sql`INSERT INTO crm_docs (collection, id, data) VALUES ('sistema', 'gmail', ${data}::jsonb)
            ON CONFLICT (collection, id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
}

export async function deleteMailConnection() {
  await sql`DELETE FROM crm_docs WHERE collection = 'sistema' AND id = 'gmail'`;
}

export async function googleToken(params) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      ...params, client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(`Google respondió ${res.status} ${body.error || ""}`), { code: body.error });
  return body;
}

const base64 = (text) => Buffer.from(text, "utf8").toString("base64");

export async function sendMail({ to, subject, text }) {
  if (/[\r\n,]/.test(to)) throw new Error("Destinatario inválido");
  const connection = await mailConnection();
  let access;
  try {
    access = await googleToken({ grant_type: "refresh_token", refresh_token: decrypt(connection.token) });
  } catch (error) {
    // La persona quitó el permiso (o venció): hay que volver a conectar.
    if (error.code === "invalid_grant") await deleteMailConnection();
    throw error;
  }

  const message = [
    `From: Kubrex <${connection.email}>`,
    `To: ${to}`,
    `Subject: =?UTF-8?B?${base64(subject)}?=`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    base64(text).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");

  const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${access.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: Buffer.from(message).toString("base64url") }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Gmail respondió ${res.status}`);
}
