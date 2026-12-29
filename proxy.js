import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Chequeo optimista: solo mira la cookie firmada. La validación real (usuario activo y permisos)
// la hacen la página del CRM y su API.
export async function proxy(request) {
  const token = request.cookies.get("kubrex_session")?.value;
  if (token && process.env.SESSION_SECRET) {
    try {
      await jwtVerify(token, new TextEncoder().encode(process.env.SESSION_SECRET), { algorithms: ["HS256"] });
      return NextResponse.next();
    } catch {}
  }
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = { matcher: ["/crm"] };
