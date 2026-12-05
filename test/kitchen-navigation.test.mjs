import assert from "node:assert/strict";
import { test } from "node:test";
import { SignJWT } from "jose";
import { NextRequest } from "next/server.js";
import { registerNextImports } from "./next-imports.mjs";

test("Kitchen login redirects signed-in visitors to Projects", async (t) => {
  const hooks = registerNextImports();
  t.after(() => hooks.deregister());
  const { middleware } = await import("../middleware.js");
  const { adminCookie, adminSecret } = await import("../lib/admin-auth.js");
  t.mock.method(Date, "now", () => 2_000_000_000_000);
  process.env.JWT_SECRET = "fixture-key-for-kitchen-navigation";

  const token = (expiration) => new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expiration)
    .sign(adminSecret());
  const valid = await token("1h");
  const expired = await token(1);
  const request = (path, session) => middleware(new NextRequest(`http://localhost:3000${path}`, {
    headers: session ? { cookie: `${adminCookie}=${session}` } : {},
  }));

  for (const session of [undefined, "invalid", expired]) {
    assert.equal((await request("/kitchen/login", session)).headers.get("x-middleware-next"), "1");
    const editor = await request("/kitchen/project", session);
    assert.equal(editor.status, 307);
    assert.equal(new URL(editor.headers.get("location")).pathname, "/kitchen/login");
  }

  const login = await request("/kitchen/login?from=bookmark", valid);
  assert.equal(login.status, 307);
  assert.equal(new URL(login.headers.get("location")).pathname, "/kitchen/project");
  assert.equal((await request("/kitchen/project", valid)).headers.get("x-middleware-next"), "1");
});
