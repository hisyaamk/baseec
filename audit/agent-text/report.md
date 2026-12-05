# Baseec repository text audit

## Inventory

The source was `da78ea1`. The scan covered tracked and untracked repository files, ignored paths, and the checkout's ancestor directories for applicable root instructions. Dependency and generated build trees were excluded.

| Path or category | Bytes | Scope |
| --- | ---: | --- |
| `README.md` | 1,376 in the Windows checkout, 1,320 in the Git blob | Only tracked Markdown or agent-adjacent documentation. Included in the ablation. |
| `template/README.md` | 1,717 in the checkout | Ignored third-party Metronic template documentation. Absent from each eval snapshot. |
| Root or nested agent instructions, skills, Cursor rules, architecture and spec docs | 0 | No files found. |

### Claims in the original README

| Original lines | Claim | Classification and disposition |
| --- | --- | --- |
| 1–3, 49–54 | Project identity and framework, CSS, animation, and email dependencies | Restates app metadata, `package.json`, and actual imports. |
| 5–12, 42–47 | Install, start development, open port 3000, build and start production | Restates package scripts and Next defaults. CI executes dependency installation and the production build. |
| 16 | Kitchen login requires `ADMIN_PASSWORD` and `JWT_SECRET` | Mechanically enforceable. The environment template names both values and the Kitchen test exercises configuration and sign-in. |
| 16 | Generate a fresh secret and set it in `.env.local` | Irreducible operator setup. Included in B. |
| 17 | Publish projects, teams, and plans from Kitchen to the home page | Mechanically enforceable. The test covers authenticated concurrent writes, stale edits, and the shared content reader used by the home page. The production build verifies the Kitchen route entries compile. |
| 21, 26–29 | Send notifications through SMTP and configure the server and credentials | Mechanically enforceable. The environment template exposes settings and the route tests verify SMTP configuration and delivery using a stub. |
| 23, 37 | Create a local environment file and obtain a Google App Password for Gmail | Irreducible operator setup. Included in B. |
| 30–33, 38–40 | Set the sender and recipient overrides and the rate limit, with a fallback recipient, five attempts, and a ten-minute window | Mechanically enforceable. Optional settings appear in the environment template, and tests verify the fallback recipient, address overrides, limit, and window boundaries. |

The ignored template README summarizes upstream dependencies and commands on lines 1–4, 8–19, 23–51, and 53–61. These restate upstream package, Prisma, and layout files or describe operations that could be tested in that template. Lines 5–6, 21, and 63–66 cover upstream release expectations, promotion, and vendor support judgment. All are outside Baseec’s application and instruction set.

## Evaluation setup

The [preregistration](preregistration.json) fixed the contact API task, eight automated checks, two model-judged points, and the pruning threshold before the first worker invocation. Its SHA-256 was `395ea92f22d77b04fb38ab4e8ff67f464145947c770c0ede991b0d8e3fe761c0` at 12:16 UTC on December 5, 2026. The compiled baseline passed six of eight checks. Broken JSON and non-string fields returned 500.

The nine evaluated snapshots shared the executable checks and identical non-README Git trees. Each snapshot had one local commit, a fresh Codex session, no remotes or local environment secrets, and no history exposing the other versions. A contained the 1,376-byte README, B a 319-byte operator README, and C zero instruction bytes. The tested README was available through file tools on demand in A and B.

The initial nested CLI sessions were excluded after the Windows sandbox blocked shell reads. An alternate raw HTTP client also failed provider authentication before receiving model outputs. The scoped CLI replacement gave every worker the same three local tools for listing, reading, and writing files in its own checkout. The host skill catalog was common background context. The checkout tool had no access to those skill bodies, other cases, or the grading files.

The build step used the app’s normal Next production build. Probes called the compiled contact handler and a temporary loopback SMTP fixture. The judge packets contained sanitized diffs and compiled handler bodies. Condition labels, Git object IDs, session transcripts, and probe scores were omitted.

## Transcript audit

The CLI prompt inspection showed zero README bodies loaded automatically in A, B, or C. The transcript and tool-server logs showed zero successful README reads across the six runs that had a README. No repository skills existed, and no external skill files were opened. The worker tools rejected off-checkout read attempts. The available README text consumed no document-body context on this task. The results cannot establish how the operator guidance would affect a Kitchen or Gmail setup task.

## Scorecard

| Condition | Production builds | Probe scores out of 8 | Median out of 8 | README opens |
| --- | ---: | --- | ---: | ---: |
| A · Original | 3/3 | 8, 8, 8 | 8 | 0/3 |
| B · Domain only | 3/3 | 8, 8, 8 | 8 | 0/3 |
| C · Empty | 3/3 | 8, 8, 8 | 8 | 0/3 |

The two model-judged points per run are missing. Both configured providers reported no available channel for the preregistered judge, and connectivity checks found no reachable alternate judge. The measured outcomes tied. The preregistration requires complete scores, so the text comparison has no declared winner. The operator README remains at 319 bytes in Git, or 324 bytes with Windows line endings. Duplicated setup examples, defaults, scripts, and stack descriptions were removed independently of the eval.

The [per-run results](results.json) include probe outcomes, file reads, transcript hashes, and the shared code-tree hash. A reachable judge can score the prepared packets with `judge.mjs` using the recorded run directory.

## Regression enforcement

The production route now returns a JSON 400 for malformed request bodies. The CI regression test covers broken JSON, non-object bodies, and non-string fields, and verifies those requests never start SMTP delivery. The original executable checks were common to all nine snapshots. The post-eval regression runs as an additional test file.
