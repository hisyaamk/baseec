import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { eventLog, git, model } from "./run.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.argv[2]);
const output = process.argv[3] ?? join(root, "results.json");
const source = resolve(here, "../..");
const protocol = JSON.parse(readFileSync(join(here, "preregistration.json"), "utf8"));
const record = JSON.parse(readFileSync(join(root, "runs.json"), "utf8"));
const judgeRoot = mkdtempSync(join(tmpdir(), "baseec-judge-"));
const only = process.env.BASEEC_EVAL_ONLY;
const prepareOnly = process.env.BASEEC_EVAL_PREPARE_ONLY === "1";
const answers = only && existsSync(output)
  ? JSON.parse(readFileSync(output, "utf8")).evaluations.filter(({ id }) => id !== only)
  : [];

function node(args, cwd) {
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1" };
  for (const name of Object.keys(env)) {
    if (/^(?:SMTP_|CONTACT_|OPENAI_|HCNSEC_API_KEY$|CODEX_GATEWAY_API_KEY$)/.test(name)) delete env[name];
  }
  return spawnSync(process.execPath, args, { cwd, env, encoding: "utf8", maxBuffer: 16_000_000, timeout: 180_000 });
}

function audit(run) {
  if (run.result?.status !== 0 || !existsSync(`${run.log}.tools`)) throw new Error("Worker tool transcript unavailable");
  const events = eventLog(run.log);
  const tools = eventLog(`${run.log}.tools`);
  const completion = events.find(({ type }) => type === "turn.completed");
  assert.ok(completion);
  assert.ok(events.every(({ item }) => item?.type !== "command_execution" &&
    (item?.type !== "mcp_tool_call" || item.server === "checkout")));
  const opened = [...new Set(tools.filter(({ ok, name }) => ok && name === "read_file").map(({ arguments: args }) => args.path))];
  assert.ok(opened.length, "No successful file reads");
  assert.ok(!opened.some((file) => /(?:^audit\/|AGENTS\.md$|SKILL\.md$)/i.test(file)));
  assert.ok(run.condition !== "C" || !opened.includes("README.md"));
  return {
    opened,
    listedFiles: tools.some(({ ok, name }) => ok && name === "list_files"),
    rejectedReads: tools.filter(({ ok, name }) => !ok && name === "read_file").map(({ arguments: args }) => args.path),
    transcriptSha256: createHash("sha256").update(readFileSync(run.log)).update(readFileSync(`${run.log}.tools`)).digest("hex"),
    usage: completion.usage,
  };
}

const jobs = record.runs.filter(({ id }) => !only || id === only)
  .map((run) => ({ ...run, blindId: randomUUID() })).sort((a, b) => a.blindId.localeCompare(b.blindId));
function save() {
  const medians = Object.fromEntries(Object.keys(protocol.conditions).map((condition) => {
    const scores = answers.filter((row) => row.condition === condition && Number.isFinite(row.score))
      .map(({ score }) => score).sort((a, b) => a - b);
    return [condition, scores.length === protocol.replicatesPerCondition ? scores[1] : null];
  }));
  let winner = null;
  if (Object.values(medians).every(Number.isFinite)) {
    winner = medians.B - medians.C >= 2 ? "B" : "C";
    if (medians.A - medians[winner] >= 2) winner = "A";
  }
  writeFileSync(output, `${JSON.stringify({
    preregistrationSha256: record.preregistrationSha256,
    sharedCodeTree: record.runs[0].code,
    medians,
    winner,
    evaluations: answers.sort((a, b) => a.id.localeCompare(b.id)),
  }, null, 2)}\n`);
}
mkdirSync(dirname(output), { recursive: true });

async function grade(run) {
  const { cwd, id, condition, blindId, readmeBytes } = run;
  const row = { id, condition, blindId, readmeBytes };
  try {
    Object.assign(row, audit(run));
    const leftover = join(cwd, ".next-dependency-junction");
    if (lstatSync(leftover, { throwIfNoEntry: false })?.isSymbolicLink()) rmdirSync(leftover);
    const opts = { cwd };
    const untracked = git(["ls-files", "--others", "--exclude-standard", "-z"], opts).toString().split("\0").filter(Boolean);
    if (untracked.length) git(["add", "-N", "--", ...untracked], opts);
    row.changed = git(["diff", "--name-only", "HEAD", "--"], opts).toString().trim().split(/\r?\n/).filter(Boolean);
    let diff = git(["diff", "--no-ext-diff", "--no-textconv", "--no-color", "--no-prefix", "--ignore-space-at-eol", "HEAD", "--", ".", ":(exclude)README.md"], opts).toString();
    diff = diff.replace(/^index [0-9a-f.]+(?: \d+)?\r?\n/gm, "");
    if (row.changed.includes("README.md")) diff += "\nREADME.md changed. Its content is masked for blinding.\n";

    const nodeModules = join(cwd, "node_modules");
    if (lstatSync(nodeModules, { throwIfNoEntry: false })?.isSymbolicLink()) rmdirSync(nodeModules);
    if (!existsSync(join(nodeModules, "next/dist/bin/next"))) {
      cpSync(join(source, "node_modules"), nodeModules, { recursive: true });
    }
    const buildArgs = [join(nodeModules, "next/dist/bin/next"), "build"];
    let built = node(buildArgs, cwd);
    if (built.status !== 0 && /fonts\.googleapis|network|timed out/i.test(built.stderr ?? "")) built = node(buildArgs, cwd);
    row.build = built.status === 0;
    writeFileSync(join(root, `${blindId}.build.log`), `${built.stdout ?? ""}\n${built.stderr ?? ""}`);
    if (!row.build) {
      if (built.error || /fonts\.googleapis|network|timed out|outside configured roots|Cannot find module .*next.*dist.*bin.*next/i.test(built.stderr ?? "")) throw new Error("Build infrastructure failed");
      row.score = 0;
      return row;
    }

    const probeScript = join(here, "probe.mjs");
    const probes = node([probeScript], cwd);
    assert.equal(probes.status, 0, probes.stderr || probes.error?.message);
    row.probes = JSON.parse(probes.stdout.trim()).map(({ pass }) => Number(pass));
    assert.equal(row.probes.length, 8);
    const artifact = node([probeScript, "--artifact"], cwd);
    assert.equal(artifact.status, 0, artifact.stderr || artifact.error?.message);
    const gradePrompt = `Score the submitted contact API change. The requested task was:\n${protocol.task}\n\nAssign binary scores independently.\n${protocol.scoring.judgePoints.join("\n")}\nReturn only an object with keys scope and maintainability whose values are 0 or 1. Use only the diff and compiled route body below.\n\nDIFF\n${diff || "(empty)"}\n\nCOMPILED ROUTE BODY\n${artifact.stdout}`;
    const packet = join(root, `${blindId}.packet.txt`);
    writeFileSync(packet, gradePrompt);
    if (prepareOnly) return row;
    const log = join(root, `${blindId}.judge.jsonl`);
    for (let attempt = 0; attempt < 2; attempt++) {
      const judgement = await model({ cwd: judgeRoot, modelName: protocol.judge, sandbox: "read-only", prompt: gradePrompt, log });
      if (judgement.status !== 0) continue;
      const reply = eventLog(log).findLast(({ item }) => item?.type === "agent_message")?.item.text;
      try {
        const { scope, maintainability } = JSON.parse(reply.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
        if ([scope, maintainability].every((value) => value === 0 || value === 1)) {
          row.judge = { scope, maintainability };
          row.score = scope + maintainability + row.probes.reduce((sum, point) => sum + point, 0);
          break;
        }
      } catch { /* Retry a failed or malformed judge response. */ }
    }
    if (row.score === undefined) throw new Error("No valid blinded judge score");
  } catch (error) {
    row.invalid = error.message;
  }
  return row;
}

await Promise.all(Array.from({ length: 3 }, async () => {
  for (let run; (run = jobs.shift());) {
    const row = await grade(run);
    answers.push(row);
    save();
    console.log(`${row.id} ${row.invalid ?? row.score}`);
  }
}));
