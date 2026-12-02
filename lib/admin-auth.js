import { jwtVerify } from "jose";

export const adminCookie = "admin_token";
export const sessionLength = 60 * 60 * 24;

export function adminSecret() {
  const secret = process.env.JWT_SECRET;
  return secret ? new TextEncoder().encode(secret) : null;
}

export async function hasAdminSession(request) {
  const secret = adminSecret();
  const token = request.cookies.get(adminCookie)?.value;
  if (!token || !secret) return false;

  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    return payload.role === "admin";
  } catch {
    return false;
  }
}
