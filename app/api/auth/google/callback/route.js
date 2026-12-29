import { NextResponse } from "next/server";
import { googleIdentity, STATE_COOKIE, userForEmail } from "../../../../../lib/google";
import { createSession } from "../../../../../lib/session";

export async function GET(request) {
  const { searchParams, origin } = request.nextUrl;
  const go = (path) => {
    const response = NextResponse.redirect(new URL(path, request.url));
    response.cookies.delete({ name: STATE_COOKIE, path: "/api/auth/google" });
    return response;
  };

  const state = searchParams.get("state");
  const code = searchParams.get("code");
  // El estado evita que otro sitio inicie una sesión en nombre de la persona.
  if (!code || !state || state !== request.cookies.get(STATE_COOKIE)?.value) return go("/login?error=google");

  let user;
  try {
    user = await userForEmail(await googleIdentity(code, `${origin}/api/auth/google/callback`));
  } catch (error) {
    console.error("Ingreso con Google:", error.message);
    return go("/login?error=google");
  }
  if (!user) return go("/login?error=sin-alta");
  await createSession(user);
  return go("/crm");
}
