import { decodeJwt } from "jose";
import { NextResponse } from "next/server";
import { getMember } from "../../../../../lib/crm";
import { googleToken, saveMailConnection, SEND_SCOPE, STATE_COOKIE } from "../../../../../lib/mail";

export async function GET(request) {
  const { searchParams, origin } = request.nextUrl;
  const go = (result) => {
    const response = NextResponse.redirect(new URL(`/crm?gmail=${result}#equipo`, request.url));
    response.cookies.delete({ name: STATE_COOKIE, path: "/api/crm/gmail" });
    return response;
  };

  const me = await getMember();
  const state = searchParams.get("state");
  const code = searchParams.get("code");
  if (!me?.admin || !code || !state || state !== request.cookies.get(STATE_COOKIE)?.value) return go("error");

  try {
    const token = await googleToken({
      code, grant_type: "authorization_code", redirect_uri: `${origin}/api/crm/gmail/callback`,
    });
    // En la pantalla de Google se puede destildar el permiso: sin él no sirve.
    if (!token.refresh_token || !token.scope?.split(" ").includes(SEND_SCOPE)) return go("sin-permiso");
    // El id_token viene directo de Google por HTTPS, no hace falta volver a verificar la firma.
    await saveMailConnection(decodeJwt(token.id_token).email, token.refresh_token);
  } catch (error) {
    console.error("Conectar Gmail:", error.message);
    return go("error");
  }
  return go("ok");
}
