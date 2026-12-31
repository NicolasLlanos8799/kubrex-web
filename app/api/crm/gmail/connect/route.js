import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getMember } from "../../../../../lib/crm";
import { googleEnabled } from "../../../../../lib/google";
import { SEND_SCOPE, STATE_COOKIE } from "../../../../../lib/mail";

// Manda a un administrador a Google para autorizar el envío desde su cuenta.
export async function GET(request) {
  const me = await getMember();
  if (!me?.admin || !googleEnabled()) return NextResponse.redirect(new URL("/crm", request.url));

  const state = randomBytes(24).toString("base64url");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${request.nextUrl.origin}/api/crm/gmail/callback`,
    response_type: "code",
    scope: `openid email ${SEND_SCOPE}`,
    access_type: "offline",
    prompt: "consent select_account",
    state,
  });
  const response = NextResponse.redirect(url);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/crm/gmail", maxAge: 600,
  });
  return response;
}
