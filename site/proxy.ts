import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/painel/login") return NextResponse.next();
  if (!request.cookies.has("admin_session")) {
    const login = new URL("/painel/login", request.url);
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/painel", "/painel/:path*"] };
