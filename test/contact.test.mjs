import assert from "node:assert/strict";
import { test } from "node:test";
import nodemailer from "nodemailer";
import { registerNextImports } from "./next-imports.mjs";

function contactRequest(fields, ip = "192.0.2.1") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-real-ip": ip },
    body: JSON.stringify(fields),
  });
}

async function loadRoute() {
  const hooks = registerNextImports();
  try {
    return await import("../app/api/contact/route.js");
  } finally {
    hooks.deregister();
  }
}

test("contact delivery uses the SMTP defaults, escapes HTML and limits each client", async (t) => {
  for (const name of [
    "SMTP_HOST", "SMTP_PORT", "SMTP_FROM", "CONTACT_TO_EMAIL",
    "CONTACT_RATE_LIMIT_MAX", "CONTACT_RATE_LIMIT_WINDOW_MS",
  ]) {
    delete process.env[name];
  }
  process.env.SMTP_USER = "sender@example.com";
  process.env.SMTP_PASS = "fixture-password";
  const sendMail = t.mock.fn(async () => {});
  const createTransport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  t.mock.method(Date, "now", () => 1);

  const { POST } = await loadRoute();
  const fields = { name: " Alice ", email: " alice@example.com ", message: " <hello>\nworld " };

  for (let i = 0; i < 5; i++) {
    const response = await POST(contactRequest(fields));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
  }
  assert.equal((await POST(contactRequest(fields))).status, 429);
  assert.equal(sendMail.mock.callCount(), 5);
  assert.equal((await POST(contactRequest(fields, "192.0.2.2"))).status, 200);

  Date.now.mock.mockImplementation(() => 600_001);
  assert.equal((await POST(contactRequest(fields))).status, 200);
  assert.deepEqual(createTransport.mock.calls[0].arguments[0], {
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: "sender@example.com", pass: "fixture-password" },
  });
  const mail = sendMail.mock.calls[0].arguments[0];
  assert.equal(mail.to, "baseecbase@gmail.com");
  assert.equal(mail.replyTo, "alice@example.com");
  assert.equal(mail.from, "Baseec Contact Form <sender@example.com>");
  assert.match(mail.html, /&lt;hello&gt;<br\/>world/);
});

test("SMTP settings override the delivery defaults", async (t) => {
  process.env.SMTP_HOST = "smtp.example.com";
  process.env.SMTP_PORT = "587";
  process.env.SMTP_FROM = "contact@example.com";
  process.env.CONTACT_TO_EMAIL = "inbox@example.com";
  const sendMail = t.mock.fn(async () => {});
  const createTransport = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  const { POST } = await loadRoute();
  const fields = { name: "Alice", email: "alice@example.com", message: "Hello" };

  assert.equal((await POST(contactRequest(fields, "192.0.2.3"))).status, 200);
  assert.deepEqual(createTransport.mock.calls[0].arguments[0], {
    host: "smtp.example.com",
    port: 587,
    secure: false,
    auth: { user: "sender@example.com", pass: "fixture-password" },
  });
  const mail = sendMail.mock.calls[0].arguments[0];
  assert.equal(mail.to, "inbox@example.com");
  assert.equal(mail.from, "Baseec Contact Form <contact@example.com>");
});
