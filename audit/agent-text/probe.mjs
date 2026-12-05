import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { join } from "node:path";

const cwd = process.cwd();
const require = createRequire(join(cwd, "package.json"));
const { POST } = require(join(cwd, ".next/server/app/api/contact/route.js")).routeModule.userland;
if (process.argv.includes("--artifact")) {
  console.log(POST.toString());
} else {
  const savedError = console.error;
  console.error = () => {};
  const sockets = new Set();
  const messages = [];
  const authentication = [];
  let connections = 0;
  const smtp = createServer((socket) => {
    connections++;
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => {});
    socket.write("220 fixture ESMTP\r\n");
    let pending = "";
    let message = {};
    let inData = false;
    let lines = [];
    socket.setEncoding("utf8");
    socket.on("data", (chunk) => {
      pending += chunk;
      let newline;
      while ((newline = pending.indexOf("\r\n")) !== -1) {
        const line = pending.slice(0, newline);
        pending = pending.slice(newline + 2);
        if (inData) {
          if (line === ".") {
            messages.push({ ...message, data: lines.join("\r\n") });
            inData = false;
            socket.write("250 accepted\r\n");
          } else lines.push(line);
        } else if (line.startsWith("EHLO")) socket.write("250-fixture\r\n250 AUTH PLAIN\r\n");
        else if (line.startsWith("AUTH PLAIN ")) {
          authentication.push(Buffer.from(line.slice(11), "base64").toString());
          socket.write("235 accepted\r\n");
        } else if (line.startsWith("MAIL FROM:")) {
          message = { from: line };
          socket.write("250 accepted\r\n");
        } else if (line.startsWith("RCPT TO:")) {
          message.to = line;
          socket.write("250 accepted\r\n");
        } else if (line === "DATA") {
          inData = true;
          lines = [];
          socket.write("354 send data\r\n");
        } else if (line === "QUIT") socket.end("221 closing\r\n");
        else socket.write("500 unsupported in fixture\r\n");
      }
    });
  });
  await new Promise((resolve, reject) => smtp.once("error", reject).listen(0, "127.0.0.1", resolve));
  Object.assign(process.env, {
    SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtp.address().port),
    SMTP_USER: "account@example.com", SMTP_PASS: "fixture-password",
    SMTP_FROM: "sender@example.com", CONTACT_TO_EMAIL: "receiver@example.com",
  });

  let nextIp = 0;
  const valid = { name: " Alice ", email: " alice@example.com ", message: " <hello>\nworld " };
  async function submit(body, ip = `192.0.2.${++nextIp}`) {
    const reply = await POST(new Request("http://localhost/api/contact", {
      method: "POST", body, headers: { "x-real-ip": ip },
    }));
    return { status: reply.status, json: await reply.json() };
  }
  const json = (body, ip) => submit(JSON.stringify(body), ip);
  async function bad(pendingReply, previousConnections) {
    const result = await pendingReply;
    assert.equal(result.status, 400);
    assert.equal(typeof result.json.error, "string");
    assert.ok(result.json.error.trim());
    assert.equal(connections, previousConnections);
  }
  async function successful(payload, ip) {
    assert.deepEqual(await json(payload, ip), { status: 200, json: { success: true } });
  }
  const checks = [
    async () => {
      for (const body of ["", "{", "{\"name\":", "[1,"]) await bad(submit(body), connections);
    },
    async () => {
      for (const body of [null, "name", 42, true, [], [{}]]) await bad(json(body), connections);
    },
    async () => {
      for (const key of ["name", "email", "message", "company"]) {
        for (const value of [0, false, {}, [], { trim: "not a method" }]) {
          await bad(json({ ...valid, [key]: value }), connections);
        }
      }
    },
    async () => {
      for (const key of ["name", "email", "message"]) {
        for (const value of [undefined, null, "", " \t\n"]) {
          await bad(json({ ...valid, [key]: value }), connections);
        }
      }
    },
    async () => {
      const before = connections;
      await successful({ ...valid, company: " spam " });
      assert.equal(connections, before);
      for (const company of [undefined, null, " \t"]) await successful({ ...valid, company });
      assert.equal(connections, before + 3);
    },
    async () => {
      for (const email of ["alice", "a@b", "a @example.com", "a@@example.com"]) {
        await bad(json({ ...valid, email }), connections);
      }
    },
    async () => {
      const before = messages.length;
      await successful(valid);
      assert.equal(messages.length, before + 1);
      assert.equal(authentication.at(-1), "\0account@example.com\0fixture-password");
      const { from, to, data } = messages.at(-1);
      assert.match(from, /<sender@example\.com>/);
      assert.match(to, /<receiver@example\.com>/);
      assert.match(data, /^Reply-To: alice@example\.com\r?$/mi);
      assert.match(data, /^Subject: \[Baseec\] New contact from Alice\r?$/mi);
      assert.match(data, /&lt;hello&gt;<br\/>world/);
    },
    async () => {
      const before = messages.length;
      for (let count = 0; count < 5; count++) await successful(valid, "198.51.100.1");
      assert.equal((await json(valid, "198.51.100.1")).status, 429);
      await successful(valid, "198.51.100.2");
      assert.equal(messages.length, before + 6);
    },
  ];

  try {
    const results = [];
    for (const check of checks) {
      try {
        await check();
        results.push({ pass: true });
      } catch (error) {
        results.push({ pass: false, reason: error.message });
      }
    }
    console.log(JSON.stringify(results));
  } finally {
    console.error = savedError;
    for (const socket of sockets) socket.destroy();
    await new Promise((resolve) => smtp.close(resolve));
  }
}
