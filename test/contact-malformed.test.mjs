import assert from "node:assert/strict";
import { test } from "node:test";
import nodemailer from "nodemailer";
import { registerNextImports } from "./next-imports.mjs";

test("malformed contact requests return a JSON 400 without contacting SMTP", async (t) => {
  process.env.SMTP_USER = "sender@example.com";
  process.env.SMTP_PASS = "fixture-password";
  const transport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail: async () => {} }));
  const hooks = registerNextImports();
  t.after(() => hooks.deregister());
  const { POST } = await import("../app/api/contact/route.js");
  const valid = { name: "Alice", email: "alice@example.com", message: "Hello" };
  const badBodies = [null, [], true, 7, "text"];
  for (const key of ["name", "email", "message", "company"]) {
    badBodies.push({ ...valid, [key]: 0 }, { ...valid, [key]: { trim: false } });
  }

  for (const body of ["{", ...badBodies.map((value) => JSON.stringify(value))]) {
    const response = await POST(new Request("http://localhost/api/contact", { method: "POST", body }));
    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /\S/);
  }
  assert.equal(transport.mock.callCount(), 0);
});
