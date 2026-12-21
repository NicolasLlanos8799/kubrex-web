import { neon } from "@neondatabase/serverless";

let client;

// Cliente SQL de Neon. Se crea al primer uso para no fallar en build si falta DATABASE_URL.
export function sql(strings, ...values) {
  if (!client) {
    if (!process.env.DATABASE_URL) throw new Error("Falta DATABASE_URL");
    client = neon(process.env.DATABASE_URL);
  }
  return client(strings, ...values);
}
