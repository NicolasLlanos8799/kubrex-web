import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Chequeo optimista: solo mira la cookie firmada. La validación real (usuario activo y rol)
// la hace requireRole() en cada página del panel.
const HOME = { admin: "/admin", profesor: "/profesor" };

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("kubrex_session")?.value;

  let role = null;
  if (token && process.env.SESSION_SECRET) {
    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.SESSION_SECRET), {
        algorithms: ["HS256"],
      });
      role = payload.role;
    } catch {}
  }

  const area = pathname.startsWith("/admin") ? "admin" : pathname.startsWith("/profesor") ? "profesor" : null;
  if (area && role !== area) {
    return NextResponse.redirect(new URL(role ? HOME[role] ?? "/login" : "/login", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/profesor/:path*"] };
