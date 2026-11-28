import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isAdminConfigured, isValidAdminSession } from "./lib/admin-auth";

export async function middleware(request) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  if (!isAdminConfigured()) {
    const loginUrl = new URL("/admin/login?setupRequired=1", request.url);
    return NextResponse.redirect(loginUrl);
  }

  const session = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!await isValidAdminSession(session)) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/enquiries"],
};
