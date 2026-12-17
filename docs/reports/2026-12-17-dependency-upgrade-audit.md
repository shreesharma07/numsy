# Dependency upgrade audit: 2026-12-17

[Docs](../README.md) › Reports › Dependency upgrade audit

| | |
| --- | --- |
| **Scope** | Upgrade of every dependency to its latest version on top of `v2.2.2`, for the next release |
| **Baseline** | `v2.2.2` (`4a8a55f`), published to npm on 2026-12-17 |
| **Tools** | Snyk CLI 1.1309.1 (org `shreesharma07`) · `pnpm audit` (pnpm 12.15.0) · Jest 30.5 · Node 20.20.2 / 22.24.0 / 24.24.0 / 26.15.0 · Microsoft Edge (Playwright 1.66) |
| **Result** | Works on every supported Node.js line. 0 open Snyk / `pnpm audit` findings in the repo. The consumer view is unchanged at 6 (all inside `exceljs@4.4.0`). No performance change |
| **Release** | **3.0.0** (major: the Node.js floor rises), held until the PR chain is merged |

## Summary

| Check | Result |
| --- | --- |
| Lint (`biome ci`) | ✅ 1 warning (new Biome 2.6.11 rule `noDescendingSpecificity` on existing website CSS) |
| Types (`tsc --noEmit`) | ✅ |
| Unit tests (Jest) | ✅ 10 suites / 149 tests; coverage back at its previous level |
| e2e (`test:e2e`) | ✅ 1/1 |
| Builds | ✅ package + dashboard, website |
| `verify:package` | ✅ 109 files; fixed for npm 12 in #7 |
| `ts-node` scripts (`cli`, `serve`, `dev`) | ✅ |
| Snyk Open Source, repo | ✅ 0 open in both projects (4 accepted, unchanged) |
| `pnpm audit` / `--prod` | ✅ 0 open after the `vite` and `minimatch` fixes below |
| Snyk Code | 6, unchanged; reviewed as false positives on 2026-10-27 |
| Consumer view (`npm i` the packed 3.0 tarball, then `snyk test`) | 6 (5 medium, 1 low), all in `exceljs@4.4.0`, the same as 2.2.2; 261 deps (263 in 2.2.2) |
| semantic-release dry run | ✅ next version **3.0.0**; release notes generate again |

## What the upgrade changed, and what it took

### NestJS 11 → 12 is ESM-only (breaking)

`@nestjs/common`, `core`, `platform-express`, `serve-static` and `testing` 12 ship as ES modules only (`"type": "module"`). numsy stays CommonJS and loads them through Node's `require(esm)`. Only the dashboard (`numsy dashboard`, `serve`) loads Nest: `require('numsy')`, `numsy/engine` and `numsy/parser` do not.

| Node.js | Library | CLI | Dashboard (`/api/health`, upload → download ZIP) |
| --- | --- | --- | --- |
| 20.20.2 | ✅ | ✅ | ✅ |
| 22.24.0 | ✅ | ✅ | ✅ |
| 24.24.0 | ✅ | ✅ | ✅ |
| 26.15.0 | ✅ | ✅ | ✅ |

`require(esm)` exists only from Node.js 20.19 and 22.12, so `engines.node` moves from `>=20` to `^20.19.0 || >=22.12.0`. Narrowing supported runtimes is a breaking change, so the commit carries a `BREAKING CHANGE` footer and the release is **3.0.0**.

### Jest and NestJS 12

Jest's module loader cannot `require()` ES modules unless VM modules are enabled. Transpiling Nest to CommonJS was tried and rejected: Nest uses `import.meta.url` and dynamic `import()`. `pnpm test` now runs `node --experimental-vm-modules node_modules/jest/bin/jest.js`, and lint-staged does the same.

jest-runtime only loads ES modules natively on Node.js ≥ 24.9, so the test suite needs Node 24.9+ (the 3 Nest suites fail on 20 and 22). The package itself is unaffected. Together with semantic-release 26 (Node ≥ 26.13), the maintainer toolchain is now Node.js 26, and the CI release job moved to Node 26.

### TypeScript 7: held at 6.0.3

TypeScript 7.0.2 has no JavaScript compiler API. ts-jest 29.4.15 (latest, peer `typescript >=4.3 <7`), ts-node and `@nestjs/schematics` 12 (peer `^6`) all need it.

With TypeScript 7, all 10 Jest suites failed, and so did `pnpm cli`, `serve`, `dev` and `test:debug` (`Cannot read properties of undefined (reading 'fileExists')`). Type-checking and the build worked. TypeScript stays on the latest 6.x until the test and dev tooling support 7, or until tests move to `@swc/jest` and ts-node is replaced.

### semantic-release 26

The release of 2.2.3 failed at `generateNotes` before any change was made: `conventional-changelog-conventionalcommits` 10 needs `conventional-changelog-writer` 9, and `@semantic-release/release-notes-generator` 14 ships writer 8. The upgrade to release-notes-generator 15 fixes this; a dry run produces the 3.0.0 notes. No 2.2.3 was published: its README badge change ships in 3.0.0.

## Security findings introduced by the new versions

| ID | Severity | Package | Path | Resolution |
| --- | --- | --- | --- | --- |
| GHSA-p4f5-76q4-ffq7 | **Critical** | `vite@8.3.5`: network-exposed dev server allows remote code execution | `website` → `vite` (and the root `vitest` copy) | **Fixed.** Website `vite` 8.3.5 → 8.4.4 (fix in 8.3.7) |
| GHSA-3924-r96c-gp9w | Low | `minimatch@11.0.9`: proto key bypasses cache-key weighting | `@nestjs/cli` 12 → `minimatch` | **Fixed.** Override widened to `minimatch@>=9.0.0 <11.0.10 → ^11.0.10` |

Both were dev-only (`pnpm audit --prod` was clean). The accepted findings from 2026-12-16 are unchanged.

## Benchmarks

Measured on this machine (AMD Ryzen 7 250, 16 threads, 15 GB, Windows 11), median of 5 runs with `scripts/benchmark.js --runs=5`. The full tables are in the [Performance guide](../guides/performance.md) and on the website's new `/performance` page.

- **3.0 against the published 2.2.2** (same script, Node.js 26.15): no engine code changed, and the results match within run-to-run noise. Validation averages 2.12 M/s against 2.18 M/s, and the same build varies by about 7% between runs.
- **By Node.js version** (500,000 numbers): analysis takes 1.2–1.6 s on Node.js 22–26 and 4.6 s on 20.20. A 4 GB heap did not change Node.js 20's result (4.26 s), so the docs recommend Node.js 22+ for files of 500,000+ rows.
- The first `--runs` implementation kept every run's results in memory and ran out of memory at 1M numbers. It was fixed before the numbers were published.

## Commits (PR chain `common` → `develop` → `staging` → `main`)

| Commit | Change |
| --- | --- |
| `test(jest)` | Run Jest with `--experimental-vm-modules` |
| `build(deps)!` | The upgrade, NestJS 12, Node.js `^20.19.0 \|\| >=22.12.0`, TypeScript held at 6 |
| `fix(security)` | `vite` 8.4.4, `minimatch` ^11.0.10 |
| `ci(release)` | Release job on Node 26 |
| `chore(bench)` | `--runs=N` median, Numsy version in the output |
| `docs(maintainers)` | Node 26 toolchain, local release steps and troubleshooting |
| `docs(readme)` | New benchmark section and the 3.0 Node.js floor |
| `feat(website)` | `/performance` page, linked from the nav, sidebar, footer and buttons on 7 pages |
| `docs(security)` | This report |

## Follow-ups

- **TypeScript 7**: revisit when ts-jest supports it, or move tests to `@swc/jest` and replace ts-node.
- **Supported versions** in `SECURITY.md` still lists 2.x. Decide the 2.x support window before 3.0.0 ships.
- **NestJS 12 for consumers**: the dashboard needs `require(esm)`. If an ESM build of numsy is planned, it would remove that dependency on Node's interop.
- Carried over: re-enable GitHub Actions (CI, Snyk, CodeQL); `exceljs` remains the source of every consumer-facing finding.

## How to rerun

```bash
pnpm install --frozen-lockfile
pnpm run check:ci && pnpm run type-check && pnpm test && pnpm run test:e2e
pnpm run build && pnpm --filter @numsy/website run build && pnpm verify:package
pnpm snyk:test --org=shreesharma07 && pnpm snyk:code --org=shreesharma07
pnpm audit && pnpm audit --prod
node scripts/benchmark.js --runs=5 --md
```
