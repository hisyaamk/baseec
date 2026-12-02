import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import {
  adminCookie,
  adminSecret,
  sessionLength,
} from "../../../lib/admin-auth";

export async function POST(request) {
  const secret = adminSecret();
  const expected = process.env.ADMIN_PASSWORD;
  if (!secret || !expected) {
    return NextResponse.json(
      { error: "Admin sign-in is not configured." },
      { status: 503 },
    );
  }
  const { password } = (await request.json().catch(() => null)) ?? {};
  const received = Buffer.from(typeof password === "string" ? password : "");
  const actual = Buffer.from(expected);
  if (received.length !== actual.length || !timingSafeEqual(received, actual)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secret);

  const response = NextResponse.json({ success: true });
  response.cookies.set(adminCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: sessionLength,
    path: "/",
  });
  return response;
}

export function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(adminCookie);
  return response;
}
