import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, copyFileSync, createWriteStream, existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = resolve(scriptDir, "../..");
const protocolBytes = readFileSync(join(scriptDir, "preregistration.json"));
const protocol = JSON.parse(protocolBytes);
const hash = (contents) => createHash("sha256").update(contents).digest("hex");
const hostGit = ["-c", `safe.directory=${source.replaceAll("\\", "/")}`, "-C", source];
const codex = process.env.BASEEC_EVAL_CODEX ?? "codex";
const providerName = process.env.BASEEC_EVAL_PROVIDER ?? "AgentRouter";
const providerUrl = process.env.BASEEC_EVAL_URL;
const providerKey = process.env.BASEEC_EVAL_KEY_NAME ?? "CODEX_GATEWAY_API_KEY";
const config = providerUrl ? [
  "-c", `model_provider=${JSON.stringify(providerName)}`,
  "-c", `model_providers.${providerName}.name=${JSON.stringify(providerName)}`,
  "-c", `model_providers.${providerName}.base_url=${JSON.stringify(providerUrl)}`,
  "-c", `model_providers.${providerName}.env_key=${JSON.stringify(providerKey)}`,
  "-c", `model_providers.${providerName}.wire_api="responses"`,
] : [];

export function git(args, options = {}) {
  const result = spawnSync("git", args, { maxBuffer: 96 * 1024 * 1024, ...options });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr?.toString());
  return result.stdout;
}

export function model({ cwd, modelName, sandbox, prompt, log, scoped = false, timeoutMs = 300_000 }) {
  const args = ["-a", "never", "exec", "--ignore-user-config", "--ignore-rules", "--ephemeral",
    "--skip-git-repo-check", "--json", "--color", "never", "-s", sandbox, "-m", modelName,
    "-c", 'model_reasoning_effort="medium"', ...config];
  if (sandbox === "read-only") args.push("--disable", "shell_tool", "--disable", "apply_patch_freeform");
  if (scoped) args.push(
    "-c", `mcp_servers.checkout.command=${JSON.stringify(process.execPath)}`,
    "-c", `mcp_servers.checkout.args=${JSON.stringify([fileURLToPath(import.meta.url), "--serve", cwd, `${log}.tools`])}`,
    ...["list_files", "read_file", "write_file"].flatMap((name) => ["-c", `mcp_servers.checkout.tools.${name}.approval_mode="approve"`]),
  );
  args.push("-C", cwd, "-");
  const env = { ...process.env };
  for (const name of Object.keys(env)) {
    if (/^CODEX_(?:DAEMON|THREAD|SESSION|TOOL_CALL|PERMISSION)/.test(name)) delete env[name];
  }
  const child = spawn(codex, args, { cwd, env, windowsHide: true });
  const stdout = createWriteStream(log);
  const stderr = createWriteStream(`${log}.stderr`);
  child.stdout.pipe(stdout);
  child.stderr.pipe(stderr);
  child.stdin.on("error", () => {});
  child.stdin.end(prompt);
  const timeout = setTimeout(() => child.kill(), timeoutMs);
  return new Promise((resolve) => {
    let launchError;
    child.once("error", (error) => { launchError = error.message; });
    child.once("close", (status) => {
      clearTimeout(timeout);
      stdout.end(() => stderr.end(() => resolve({ status, launchError })));
    });
  });
}

function setup(condition, sharedDependencies) {
  const cwd = mkdtempSync(join(tmpdir(), "baseec-work-"));
  const gitOptions = { cwd };
  const changed = [".gitignore", "package.json", ".env.example", ".github/workflows/checks.yml",
    "test/contact.test.mjs", "test/kitchen.test.mjs", "test/next-imports.mjs"];
  const files = git([...hostGit, "ls-tree", "-r", "--name-only", "-z", protocol.source]).toString().split("\0").filter(Boolean);
  const archive = git([...hostGit, "archive", "--format=tar", protocol.source]);
  const extracted = spawnSync("tar", ["-xf", "-", "-C", cwd], { input: archive });
  assert.equal(extracted.status, 0, extracted.error?.message ?? extracted.stderr?.toString());
  for (const file of changed) {
    const destination = join(cwd, file);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(join(source, file), destination);
  }
  git(["init", "-q", "-b", "main"], gitOptions);
  git(["config", "core.autocrlf", "false"], gitOptions);
  git(["config", "user.name", "Eval"], gitOptions);
  git(["config", "user.email", "eval@example.invalid"], gitOptions);
  git(["add", "--", ...new Set([...files, ...changed].filter((file) => file !== "README.md"))], gitOptions);
  const code = git(["write-tree"], gitOptions).toString().trim();
  if (condition === "B") writeFileSync(join(cwd, "README.md"), protocol.domainReadme);
  if (condition === "C") {
    unlinkSync(join(cwd, "README.md"));
  } else {
    git(["add", "--", "README.md"], gitOptions);
  }
  git(["-c", "commit.gpgsign=false", "commit", "-qm", "Baseec snapshot"], {
    cwd,
    env: { ...process.env, GIT_AUTHOR_DATE: "2026-12-05T00:00:00Z", GIT_COMMITTER_DATE: "2026-12-05T00:00:00Z" },
  });
  symlinkSync(sharedDependencies, join(cwd, "node_modules"), "junction");
  assert.equal(git(["status", "--porcelain"], gitOptions).toString(), "");
  return {
    cwd, code, condition,
    commit: git(["rev-parse", "HEAD"], gitOptions).toString().trim(),
    readmeBytes: condition === "C" ? 0 : readFileSync(join(cwd, "README.md")).length,
  };
}

export function eventLog(path) {
  return readFileSync(path, "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

const argument = { type: "string" };
const tool = (name, description, properties) => ({
  name, description,
  inputSchema: { type: "object", properties, required: Object.keys(properties), additionalProperties: false },
});
const workerTools = [
  tool("list_files", "List paths in the current checkout", {}),
  tool("read_file", "Read a tracked text file", { path: argument }),
  tool("write_file", "Replace a text file or add a source file or test", { path: argument, contents: argument }),
];

function filesFor(run) {
  const files = new Set(git(["ls-files", "-z"], { cwd: run.cwd }).toString().split("\0").filter(Boolean));
  return (name, args) => {
    if (name === "list_files") return [...files].sort().join("\n");
    const { path, contents } = args;
    if (typeof path !== "string" || !/^[\w.\-/[\]()]+$/.test(path) ||
      path.split("/").some((segment) => !segment || segment === "." || segment === ".." || segment.toLowerCase() === ".git")) {
      throw new Error("Invalid repository-relative file path");
    }
    const destination = join(run.cwd, path);
    if (name === "read_file" && files.has(path)) {
      if (/\.(?:png|ico|woff2?)$/i.test(path)) throw new Error("Binary file");
      const value = readFileSync(destination, "utf8");
      if (value.length > 80_000) throw new Error("File too large to read");
      return value;
    }
    if (name === "write_file" && /^(?:(?:app|lib|test)\/.*\.(?:[cm]?js|jsx)|README\.md|package(?:-lock)?\.json)$/.test(path)) {
      if (typeof contents !== "string" || contents.length > 100_000) throw new Error("Invalid file contents");
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, contents);
      files.add(path);
      return "Saved";
    }
    throw new Error("File unavailable in this checkout");
  };
}

async function serveFiles(cwd, log) {
  const useFile = filesFor({ cwd });
  const send = (message) => process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
  for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
    const { id, method, params } = JSON.parse(line);
    if (id === undefined) continue;
    if (method === "initialize") {
      send({ id, result: { protocolVersion: params.protocolVersion, capabilities: { tools: {} },
        serverInfo: { name: "checkout", version: "1.0.0" },
        instructions: "Inspect and apply the requested change with these checkout-scoped tools. An external runner will execute tests." } });
    } else if (method === "tools/list") {
      send({ id, result: { tools: workerTools } });
    } else if (method === "tools/call") {
      let output;
      let ok = false;
      try {
        output = useFile(params.name, params.arguments ?? {});
        ok = true;
      } catch (error) {
        output = error.message;
      }
      appendFileSync(log, `${JSON.stringify({ ok, name: params.name, arguments: params.arguments, output })}\n`);
      send({ id, result: { content: [{ type: "text", text: output }], isError: !ok } });
    } else if (method === "ping") {
      send({ id, result: {} });
    } else {
      send({ id, error: { code: -32601, message: "Method not found" } });
    }
  }
}

async function main() {
  const root = process.argv[2] ?? mkdtempSync(join(tmpdir(), "baseec-text-eval-"));
  assert.equal(existsSync(join(root, "runs.json")), false);
  mkdirSync(root, { recursive: true });
  const deps = join(source, "node_modules");
  const runner = process.env.BASEEC_EVAL_RUNNER ?? "scoped";
  const conditions = ["C", "A", "B", "B", "C", "A", "A", "B", "C"];
  const runs = conditions.map((condition, index) => ({
    ...setup(condition, deps),
    id: String(index + 1).padStart(2, "0"),
  }));
  assert.equal(new Set(runs.map(({ code }) => code)).size, 1);
  const writeResults = () => writeFileSync(join(root, "runs.json"), JSON.stringify({
    preregistrationSha256: hash(protocolBytes), runner, started: new Date(started).toISOString(), runs,
  }, null, 2));
  const started = Date.now();
  writeResults();
  console.log(root);
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let run; (run = runs.find((candidate) => !candidate.started));) {
      run.started = new Date().toISOString();
      run.log = join(root, `${run.id}.jsonl`);
      run.result = await model({ cwd: run.cwd, modelName: protocol.worker, sandbox: runner === "cli" ? "workspace-write" : "read-only", prompt: protocol.task, log: run.log, scoped: runner !== "cli" });
      run.ended = new Date().toISOString();
      writeResults();
      console.log(`${run.id} exited ${run.result.status}`);
    }
  }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === "--serve") await serveFiles(process.argv[3], process.argv[4]);
  else if (process.argv[2] === "--smoke") {
    const cwd = process.argv[3];
    const log = join(tmpdir(), "baseec-eval-tool-smoke.jsonl");
    const result = await model({ cwd, log, modelName: protocol.worker, sandbox: "read-only", scoped: true,
      prompt: "Use checkout.read_file to read exactly package.json, then reply with the package name. Do not modify anything." });
    console.log(result, log);
  } else await main();
}
