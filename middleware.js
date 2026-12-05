import { NextResponse } from "next/server";
import { adminCookie, hasAdminSession } from "./lib/admin-auth.js";

export async function middleware(request) {
  const signedIn = await hasAdminSession(request);
  if (request.nextUrl.pathname === "/kitchen/login") {
    return signedIn
      ? NextResponse.redirect(new URL("/kitchen/project", request.url))
      : NextResponse.next();
  }
  if (signedIn) return NextResponse.next();

  const response = NextResponse.redirect(
    new URL("/kitchen/login", request.url),
  );
  response.cookies.delete(adminCookie);
  return response;
}

export const config = { matcher: ["/kitchen/:path*"] };
