import "server-only";

// Los emails salen por un Google Apps Script (scripts/apps-script/correo.gs).
export const mailEnabled = () => Boolean(process.env.GAS_URL && process.env.GAS_SECRET);

export async function sendMail({ to, subject, text }) {
  const res = await fetch(process.env.GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: process.env.GAS_SECRET, to, subject, text }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const result = await res.json().catch(() => ({}));
  if (!result.success) throw new Error(result.error || `El script respondió ${res.status}`);
}
