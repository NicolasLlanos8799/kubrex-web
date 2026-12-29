import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { googleEnabled, STATE_COOKIE } from "../../../../lib/google";

// Manda a la persona a elegir su cuenta de Google.
export async function GET(request) {
  if (!googleEnabled()) return NextResponse.redirect(new URL("/login", request.url));
  const state = randomBytes(24).toString("base64url");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${request.nextUrl.origin}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    prompt: "select_account",
    state,
  });
  const response = NextResponse.redirect(url);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/auth/google", maxAge: 600,
  });
  return response;
}
