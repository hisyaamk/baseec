import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { eventLog, model } from "./run.mjs";

const [directory, scorePath, ...alternatives] = process.argv.slice(2);
const root = resolve(directory);
const results = JSON.parse(readFileSync(scorePath, "utf8"));
const cwd = mkdtempSync(join(tmpdir(), "baseec-judge-"));
const names = [...new Set(["gpt-6.2-astra", ...alternatives])];

async function connectivity(modelName, i) {
  const log = join(cwd, `connectivity-${i}.jsonl`);
  const check = await model({ cwd, modelName, sandbox: "read-only", prompt: "Reply exactly READY. Use no tools.", log, timeoutMs: 50_000 });
  const response = eventLog(log).findLast(({ item }) => item?.type === "agent_message")?.item.text;
  console.log(`${modelName}: ${check.status === 0 && response?.includes("READY") ? "reachable" : "unavailable"}`);
  return check.status === 0 && response?.includes("READY") ? modelName : null;
}

const modelName = (await Promise.all(names.map(connectivity))).find(Boolean);
if (!modelName) throw new Error("No independent judge model was reachable");
assert.notEqual(modelName, "gpt-6.2-sol");
console.log(`Independent judge: ${modelName}`);

const work = results.evaluations.filter(({ build, score }) => build && score === undefined)
  .sort((a, b) => a.blindId.localeCompare(b.blindId));
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let row; (row = work.shift());) {
    const prompt = readFileSync(join(root, `${row.blindId}.packet.txt`), "utf8");
    const log = join(root, `${row.blindId}.independent-judge.jsonl`);
    const verdict = await model({ cwd, modelName, sandbox: "read-only", prompt, log, timeoutMs: 90_000 });
    if (verdict.status !== 0) continue;
    const reply = eventLog(log).findLast(({ item }) => item?.type === "agent_message")?.item.text;
    try {
      const judged = JSON.parse(reply.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
      const { scope, maintainability } = judged;
      if (![scope, maintainability].every((value) => value === 0 || value === 1)) continue;
      row.judge = { scope, maintainability };
      row.score = scope + maintainability + row.probes.reduce((total, point) => total + point, 0);
      delete row.invalid;
    } catch { /* Preserve an incomplete score when the judge output is invalid. */ }
  }
}));

results.judgeModel = modelName;
for (const condition of ["A", "B", "C"]) {
  const scores = results.evaluations.filter((row) => row.condition === condition && Number.isFinite(row.score)).map(({ score }) => score).sort((a, b) => a - b);
  results.medians[condition] = scores.length === 3 ? scores[1] : null;
}
results.winner = null;
if (Object.values(results.medians).every(Number.isFinite)) {
  const { A, B, C } = results.medians;
  const smaller = B - C >= 2 ? "B" : "C";
  results.winner = A - results.medians[smaller] >= 2 ? "A" : smaller;
}
writeFileSync(scorePath, `${JSON.stringify(results, null, 2)}\n`);
console.log(JSON.stringify({ medians: results.medians, winner: results.winner }));
