# Dependency security CI — ready for PM review

Verified 2026-11-04. **DONE locally; remote CI NOT_RUN for this patch.**

- Repository: `PNHD/pnhd-portfolio`; verified origin/main/base: `1116ff6af14b2a18603c25b19cc1717aeca46d58`.
- Isolated worktree: `E:\Projects\CAREER-OPS\pnhd-portfolio-security-ci-20261104`.
- Branch: `fix/dependency-security-ci-20261104`.
- Patch commit: `5dfe921ecd83bacd4771316f0f7a04b0e10e0c03` (local only).
- PM: existing CAREER-OPS / ChatGPT Work; executor: current Orca/Codex. No account/model/reasoning/permission changes.

## Root cause and patch

[Failed run 41815945043](https://github.com/PNHD/pnhd-portfolio/actions/runs/41815945043), job `126526592876`, failed at `npm audit --audit-level=high`; subsequent portfolio/lint/build/analytics steps were skipped. The pinned Next.js release and stale transitive lockfile entries match published advisories. This is dependency state, not evidence of a production compromise.

Only `package.json` and `package-lock.json` change application inputs. Next.js and eslint-config-next move together from **16.3.3 to 16.4.1**, the first stable release clearing the recorded Next.js advisory ranges ([official security release](https://github.com/vercel/next.js/releases/tag/v16.4.1)). Existing dependency ranges permit all transitive updates below. No overrides, new dependencies, source/config/script/workflow changes or audit suppression. No `npm audit fix` was used.

Lockfile review: 48 changed entries including root metadata, synchronized Next/SWC packages and sharp binaries/libvips. No dependency paths added/removed. `@emnapi/runtime` 1.11.3 is required by updated sharp-wasm32; unrelated fastq/semver updates were excluded. Next's bundled static-export/upgrade documentation was read.

## All baseline Critical/High package groups

Reachability below is a source-based assessment of this repository's **static export**, not a live Cloudflare configuration attestation or exploit test. Full advisory URLs/ranges and installed versions are retained in `evidence/security-ci-20261104/lockfile-review.json` and `audit-before.json`.

| Package | Severity | Locked before → after | Production / build / development assessment |
|---|---|---|---|
| next | Critical | 16.3.3 → 16.4.1 | Exported HTML/JS has no Next request handlers. Image optimization is disabled (`images.unoptimized`); no `use cache` or Server Actions found. Thus recorded image-optimization RCE/SSRF, cache faults and Server Actions DoS have no identified exported server path. `next/og` executes during build with repository constants, no attacker-controlled SVG input found. Dev MCP disclosure concerns `next dev`, not exported files. [OG advisory](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j), [cache RCE](https://github.com/advisories/GHSA-673q-mjm6-r5xr). |
| dompurify | Critical | 3.4.14 → 3.4.17 | Browser-capable via PostHog. Inspected product-tour sanitization does not enable the vulnerable template/DOM-return/IN_PLACE modes; application has no direct DOMPurify call. Exact exploit reachability through all remotely configured SDK features is unproven; static export alone does not remove client XSS risk. [Template bypass](https://github.com/advisories/GHSA-cg2g-xh64-v4q7), [hook bypass](https://github.com/advisories/GHSA-mrv2-3pqr-j5jr). |
| sharp | High | 0.35.3 → 0.35.5 | Next optional native image dependency; build/tooling surface, no exported image API. Malicious image decoding matters if untrusted images enter build; Linux native exposure differs from local Windows. [libheif](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c), [librsvg](https://github.com/advisories/GHSA-wq5f-xc86-pv6w). |
| brace-expansion | High | 1.1.18 / 5.0.9 → 1.1.21 / 5.0.12 | ESLint/TypeScript glob dependencies; development/lint inputs, no identified browser runtime use. Nested/recursive expansion can exhaust CPU/stack. [Advisory](https://github.com/advisories/GHSA-qhr7-859c-m2p7). |
| js-yaml | High | 3.15.1 / 4.3.1 → 3.15.2 / 4.3.2 | Via gray-matter and ESLint. No gray-matter imports found in src/scripts; ESLint parses development configuration. No identified public YAML parser. [Merge-key DoS](https://github.com/advisories/GHSA-2883-xcg3-v3hh). |
| source-map-js | High | 1.2.1 → 1.2.2 | PostCSS/Next/Tailwind build source-map processing; no identified browser execution path. Untrusted indexed maps can block build processing. [Advisory](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). |
| zod | High | 4.4.3 → 4.6.7 | ESLint react-hooks schema dependency, development/lint surface; no direct application import or public validation endpoint found. [Collection memory exhaustion](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5). |

Every direct advisory range for these seven groups was checked against all matching patched lockfile entries: clear. Severity here is npm package-group severity; 23 is not a count of distinct exploitable CVEs.

## Actual verification

Local Windows, Node **24.15.0**, npm **11.12.1**. Original CI: Ubuntu, Node **22.23.4**, npm **10.9.9**. Relevant dependency engines accept Node 22; Linux/Node 22 execution still requires CI after PM authorizes publication.

| Command | Result |
|---|---|
| Baseline `npm ci --no-audit` | PASS, installs unchanged lockfile |
| Baseline `npm audit --audit-level=high --json` | FAIL, exit 1: **23 = 16 Moderate + 5 High + 2 Critical**, matching CI |
| Final `npm ci --no-audit` | PASS, installs final committed lockfile |
| `npm audit --audit-level=high` | **PASS**, exit 0: **16 Moderate, 0 High, 0 Critical** |
| `npm run audit:portfolio` | **PASS**, exit 0 |
| `npm run lint` | **PASS**, exit 0; 14 warnings, 0 errors |
| `npm run build` | **PASS**, exit 0; all 15 listed routes statically prerendered |
| `npm run test:analytics` | **PASS**, exit 0; test rebuild and headless Chromium verify pageviews, navigation, UTM sanitization, interactions and privacy exclusions against a localhost sink |
| `npm ls --all --json`, `git diff --check` | PASS |
| Independent read-only review of patch commit | No actionable findings; advisory ranges, semver/engines, platform alignment and unchanged scripts/gate checked |

Raw before/after JSON, per-command logs (trailing console whitespace normalized), exit codes/timings and lockfile review: `evidence/security-ci-20261104/`. Telemetry disabled for verification; analytics regression uses its existing synthetic test key and local sink. No credentials copied/read into evidence.

## Remaining limits and exact next action

- **16 Moderate findings remain**: minimatch 3.1.5 / 10.2.5 and 15 dependent ESLint package groups. [Patched minimatch is 11.0.1](https://github.com/advisories/GHSA-g3hv-75wg-m249); forcing it across existing major/API constraints would enlarge this fix. No waiver or gate change: existing `high` threshold passes. Treat attacker-controlled lint glob patterns as unsafe; plan an upstream-compatible tooling update separately.
- No local blocker for PM review. Remote CI, live deployment and production verification of this patch are **NOT_RUN**. Production remains on the previous deployment; this local patch does not remediate it until an authorized release.
- Original dirty worktree HEAD/status and all dirty tracked-file SHA256 hashes were rechecked unchanged. `portfolio-live` remains clean at the supplied base. No worktree was reset/cleaned/merged.
- **Next action:** Work PM reviews `1116ff6..fix/dependency-security-ci-20261104` and this evidence; then explicitly authorizes the branch/PR publication route. Require Ubuntu/Node 22 `verify` to pass before any separately authorized merge/deploy. No push, merge, deployment or paid action performed.
