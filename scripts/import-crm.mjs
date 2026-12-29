// Carga datos-iniciales.json en la base. No pisa registros existentes.
// Uso: DATABASE_URL=... npm run crm:import -- ruta/datos-iniciales.json email-del-admin
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const [file, email] = process.argv.slice(2);
if (!process.env.DATABASE_URL || !file || !email) {
  console.error("Uso: DATABASE_URL=... npm run crm:import -- ruta/datos-iniciales.json email-del-admin");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const [admin] = await sql`SELECT id FROM users WHERE email = ${email.trim().toLowerCase()} AND role = 'admin'`;
if (!admin) {
  console.error("No hay un administrador con ese email. Activá primero su cuenta (npm run admin:invite).");
  process.exit(1);
}
const data = JSON.parse(readFileSync(file, "utf8").replaceAll("__ADMIN__", admin.id));
let total = 0;
for (const [collection, docs] of Object.entries(data)) {
  for (const [id, doc] of Object.entries(docs)) {
    const rows = await sql`INSERT INTO crm_docs (collection, id, data) VALUES (${collection}, ${id}, ${JSON.stringify(doc)}::jsonb)
                           ON CONFLICT (collection, id) DO NOTHING RETURNING id`;
    total += rows.length;
  }
}
console.log(`Registros importados: ${total}`);
