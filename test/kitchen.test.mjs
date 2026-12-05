import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { NextRequest } from "next/server.js";
import { registerNextImports } from "./next-imports.mjs";

function request(path, { cookie, method = "GET", body } = {}) {
  return new NextRequest(`http://localhost${path}`, {
    method,
    headers: cookie ? { cookie } : {},
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test("Kitchen signs in and publishes each section through the public content store", async (t) => {
  const cwd = process.cwd();
  const fixture = await mkdtemp(join(tmpdir(), "baseec-kitchen-test-"));
  t.after(async () => {
    process.chdir(cwd);
    await rm(join(fixture, "data", "content.json"), { force: true });
    await rm(join(fixture, "data"), { force: true, recursive: true });
    await rm(fixture, { force: true, recursive: true });
  });
  await cp(join(cwd, "data"), join(fixture, "data"), { recursive: true });
  process.chdir(fixture);
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  const hooks = registerNextImports();
  t.after(() => hooks.deregister());
  const auth = await import("../app/api/auth/route.js");
  const content = await import("../app/api/content/route.js");
  const { getContent } = await import("../lib/content.js");

  process.env.ADMIN_PASSWORD = "fixture-password";
  delete process.env.JWT_SECRET;
  const signIn = () => request("/api/auth", {
    method: "POST",
    body: { password: "fixture-password" },
  });
  assert.equal((await auth.POST(signIn())).status, 503);
  process.env.JWT_SECRET = "fixture-key-for-signing-admin-session";
  const login = await auth.POST(signIn());
  assert.equal(login.status, 200);
  const cookie = login.headers.get("set-cookie").split(";")[0];
  assert.equal((await content.GET(request("/api/content?editor"))).status, 401);

  const before = await getContent();
  const edits = {
    projects: [{ title: "Fixture project" }],
    team: [{ name: "Fixture teammate" }],
    plans: [{ title: "Fixture plan", highlight: true }],
  };
  const save = (section, items, session) => content.PATCH(request("/api/content", {
    method: "PATCH",
    cookie: session,
    body: { section, previous: before[section], items },
  }));
  assert.equal((await save("projects", edits.projects)).status, 401);
  const saved = await Promise.all(Object.entries(edits).map(([section, items]) => save(section, items, cookie)));
  assert.deepEqual(saved.map(({ status }) => status), [200, 200, 200]);
  assert.equal((await save("projects", [], cookie)).status, 409);
  const publicContent = await content.GET(request("/api/content"));
  const expected = { ...before, ...edits };
  assert.deepEqual(await publicContent.json(), expected);
  assert.deepEqual(await getContent(), expected);
  assert.deepEqual(JSON.parse(await readFile(join("data", "content.json"), "utf8")), expected);
});
