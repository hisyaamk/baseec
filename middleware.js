import { NextResponse } from "next/server";
import { adminCookie, hasAdminSession } from "./lib/admin-auth";

export async function middleware(request) {
  if (
    request.nextUrl.pathname === "/kitchen/login" ||
    (await hasAdminSession(request))
  ) {
    return NextResponse.next();
  }
  const response = NextResponse.redirect(
    new URL("/kitchen/login", request.url),
  );
  response.cookies.delete(adminCookie);
  return response;
}

export const config = { matcher: ["/kitchen/:path*"] };
