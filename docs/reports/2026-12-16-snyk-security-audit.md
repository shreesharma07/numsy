# Snyk security audit: 2026-12-16

[Docs](../README.md) › Reports › Snyk security audit

| | |
| --- | --- |
| **Scope** | `numsy` (root package), `@numsy/website` workspace, and the published package as a consumer installs it |
| **Baseline** | `v2.2.1` (`78b9d6e`) |
| **Tools** | Snyk CLI 1.1308.3 (org `shreesharma07`) · `pnpm audit` (pnpm 12.15.0) · Node 20.20.2 / 22.24.0 / 24.24.0 / 26.15.0 |
| **Result** | Snyk could not scan at all (invalid `.snyk`). After the fix: repo **0 open** (4 accepted, each with a reason and expiry). The consumer view of the published package drops from **8 to 6**, all of them inside `exceljs@4.4.0` |
| **Release** | `numsy` **2.2.2** (patch, npm `latest`) · website **1.2.1** |

## Summary

| Scan | Command | Before (`v2.2.1`) | After |
| --- | --- | --- | --- |
| Open source (Snyk), repo | `pnpm snyk:test --org=shreesharma07` | ❌ **CLI error** `SNYK-POLICY-0002` (`.snyk` rejected). Once run correctly: root **7** (all medium/low), website **5** (**1 critical, 1 high**) | ✅ 0 open in both projects (4 accepted) |
| Open source (pnpm) | `pnpm audit` | **13**: 1 critical, 4 high, 8 moderate | ✅ 0 open (2 audited exceptions) |
| Open source (pnpm), prod only | `pnpm audit --prod` | **7**: 2 high, 5 moderate | ✅ 0 open (1 audited exception) |
| **Published package, consumer install** | `npm i numsy` then `snyk test` | **8** (7 medium, 1 low) | **6** (5 medium, 1 low), all in `exceljs@4.4.0`, none reachable from numsy |
| Static analysis | `pnpm snyk:code` | 6 (1 high, 2 medium, 3 low) | 6, unchanged; the same findings reviewed as false positives on 2026-10-27 |

## Why the consumer view matters

`overrides` in `pnpm-workspace.yaml` only change this repo's lockfile. npm does not apply them when someone installs `numsy`, so they never reach users, the Snyk package page or the README badge. On 2026-10-27 the `unzipper` and `uuid` pins cleaned the repo scan, but users still installed `unzipper@0.10.14` and `uuid@8.3.2` through exceljs.

To shrink what users actually install, a fix has to change `dependencies` in `package.json`. That is why this audit **replaces `archiver` with `jszip`** instead of only pinning archiver's glob and minimatch.

## Dependency findings

### Fixed for consumers (ships in 2.2.2)

| ID | Severity | Package | Path | Resolution |
| --- | --- | --- | --- | --- |
| [SNYK-JS-GLOB-22112102](https://security.snyk.io/vuln/SNYK-JS-GLOB-22112102) | Medium | `glob@10.5.0` | `archiver@7` → `archiver-utils@5` → `glob` | **Removed.** `archiver` dropped from `dependencies` |
| [SNYK-JS-GLOB-23745862](https://security.snyk.io/vuln/SNYK-JS-GLOB-23745862) | Medium | `glob@10.5.0` | same | **Removed** (this path) |
| [SNYK-JS-MINIMATCH-23184402](https://security.snyk.io/vuln/SNYK-JS-MINIMATCH-23184402) | Medium | `minimatch@9.0.9` | `archiver@7` → … → `glob@10` → `minimatch` | **Removed** |

`archiver` was used only to bundle output files into a ZIP (`FileProcessor.createZipFile`, `FileProcessorService.createZipFile`). Both now call an internal `writeZip()` helper (`src/common/functions/zip.functions.ts`) built on **JSZip**. exceljs already depends on JSZip, so consumers get no new package, and the install shrinks from 323 to 263 dependencies. `writeZip` is not exported, so the public API is unchanged. Path validation in `FileProcessorService` is kept as it was.

### Fixed in the repo (lockfile `overrides`, dev tooling and website)

| ID / GHSA | Severity | Package | Path | Resolution |
| --- | --- | --- | --- | --- |
| [SNYK-JS-REACTROUTER-23184458](https://security.snyk.io/vuln/SNYK-JS-REACTROUTER-23184458) / GHSA-qhgm-jj2j-75wj | **Critical** | `react-router@7.18.4` (prototype pollution) | `website` → `react-router-dom` | **Fixed.** `react-router-dom` 7.18.4 → **7.18.7** |
| [SNYK-JS-REACTROUTER-23184471](https://security.snyk.io/vuln/SNYK-JS-REACTROUTER-23184471) / GHSA-2rq8-3rm6-2w8f | High | `react-router@7.18.4` (SSR DoS) | same | **Fixed**, same bump (the site is a SPA, so the SSR path was not exposed) |
| GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f | **Critical**, high, high | `cross-spawn@7.0.6` (Windows command/argument injection) | `semantic-release` → `execa` (dev) | **Fixed.** `cross-spawn@>=7.0.0 <7.1.1 → ^7.1.2` |
| [SNYK-JS-QS-21755395](https://security.snyk.io/vuln/SNYK-JS-QS-21755395) | Medium | `qs@6.16.1` | `express` → `body-parser` → `qs` | **Fixed.** `qs@>=6.0.0 <6.16.2 → ^6.16.2`. Consumers already resolve `qs@6.17.x` from express's range |
| GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 | Moderate | `minimatch@10.2.6` | `@swc/cli`, `nodemon`, `test-exclude`, `glob@13` | **Fixed.** `minimatch@>=9.0.0 <11.0.8 → ^11.0.8` |
| GHSA-3g3m-2fjr-6pw4, GHSA-qxr8-q827-836c, GHSA-c6wh-w8c3-cv3g | Moderate | `glob@13.0.6` | `jest`, `@nestjs/cli`, `rimraf`, `test-exclude` | **Fixed.** `glob@>=10.0.0 <14.0.6 → ^14.0.6` |
| GHSA-rfgr-cjwv-66j6 | Moderate | `semver@7.8.5`, `semver@6.3.1` | `semantic-release`, `jest` → `@babel/core` (dev) | **Fixed.** `^7.8.6` / `^6.3.2` |
| GHSA-6jpm-p5cq-9q44 | Moderate | `terser@5.51.2` | `webpack`, `vite` (dev) | **Fixed.** `^5.51.3` |
| [SNYK-JS-MINIMATCH-22111072](https://security.snyk.io/vuln/SNYK-JS-MINIMATCH-22111072) | Medium | `minimatch@5.1.9` | `archiver` → `readdir-glob@1` | **Fixed.** `readdir-glob@<3.0.0 → ^3.0.0` (dual CJS/ESM, uses minimatch ≥10) |

Every new override uses a `^` cap. glob 13 had arrived because the old open-ended pin (`glob@>=10.2.0 <10.5.0 → >=10.5.0`) let a major through. That pin and the two superseded minimatch 9 pins are removed.

glob and minimatch have **no backported fixes**: the patched lines start at glob 14.0.6 and minimatch 11.0.8. Before forcing those majors, every consumer in the tree was checked. All of them call only `glob.sync`, `globSync`, `glob()`, `minimatch()` or `new Minimatch().match`, none of which changed. Neither override reaches the APIs removed in glob 14 or minimatch 11 (`makeRe`, `Minimatch#regexp`, `AST`, the `debug` option, glob stream APIs). glob 13 and 14 return identical results on Windows (native separators).

### Accepted (no fix reachable; not reachable from numsy)

| ID | Severity | Package | Path | Why it is not reachable | Expires |
| --- | --- | --- | --- | --- | --- |
| [SNYK-JS-GLOB-23745862](https://security.snyk.io/vuln/SNYK-JS-GLOB-23745862) / GHSA-c6wh-w8c3-cv3g | Medium | `glob@7.2.3` | `exceljs` → `archiver@5` → `archiver-utils` | Needs a caller-supplied `root`/`cwd` containing braces plus an absolute `ignore` pattern. exceljs uses archiver only in its streaming `WorkbookWriter` (`append`, `finalize`) and never calls the glob helpers | 2027-06-16 |
| [SNYK-JS-MINIMATCH-22111072](https://security.snyk.io/vuln/SNYK-JS-MINIMATCH-22111072) | Medium | `minimatch@3.1.5` (consumers also `5.1.9`) | same, via `glob@7`. Consumers also get it through `exceljs` → `unzipper` → `fstream` → `rimraf@2` → `glob@7` and `archiver@5` → `readdir-glob@1` | Needs an attacker-supplied pattern. exceljs calls none of archiver's glob helpers, never uses fstream/rimraf (unzipper `Extract` only), and never calls `archive.glob()`. No 3.x/5.x fix | 2027-06-16 |
| [SNYK-JS-INFLIGHT-6095116](https://security.snyk.io/vuln/SNYK-JS-INFLIGHT-6095116) | Medium | `inflight@1.0.6` | same, via `glob@7` | Unchanged from 2026-10-27 | 2027-04-27 |
| [SNYK-JS-JSZIP-24427184](https://security.snyk.io/vuln/SNYK-JS-JSZIP-24427184) | Low | `jszip@3.10.2` | `jszip` (direct), `exceljs` → `jszip` | Published 2026-12-16, no fix. Affects only apps that **write `zip.files` entry names to disk**. numsy only creates archives with fixed entry names, and exceljs reads workbook entries in memory | 2027-03-16 (short: expect a fix) |
| [SNYK-JS-UNZIPPER-18365659](https://security.snyk.io/vuln/SNYK-JS-UNZIPPER-18365659) | Medium | `unzipper@0.10.14` | consumer install only: `exceljs` → `unzipper` | Zip slip in `Extract` / `Open.directory`. exceljs uses unzipper only in the streaming `WorkbookReader`, through `Parse`, never `Extract`. numsy reads workbooks with `xlsx.load` / `xlsx.readFile` (JSZip) | n/a (repo override pins 0.12.5) |
| [SNYK-JS-UUID-16133035](https://security.snyk.io/vuln/SNYK-JS-UUID-16133035) | Medium | `uuid@8.3.2` | consumer install only: `exceljs` → `uuid` | Out-of-range writes to a caller-supplied `buf`. exceljs only calls `uuidv4()` without a buffer | n/a (repo override pins 11.x) |

The first four are recorded in `.snyk` and `website/.snyk` with paths scoped to the `exceljs` subtree, so the same package arriving by a new path still fails the scan. `GHSA-c6wh-w8c3-cv3g` is in `auditConfig.ignoreGhsas`; the glob override guarantees glob 7 is the only version it can match.

### Options considered and rejected

| Option | Why not |
| --- | --- |
| Upgrade to `archiver@8.0.0` (no `archiver-utils`) | ESM-only (`"type": "module"`). numsy ships CommonJS, and the dependency would load through `require(esm)`, which is not guaranteed across `engines: >=20`. It also still pulls `readdir-glob@3` → `minimatch@10` for consumers |
| Override `exceljs>archiver` to `^7` | Removes glob 7 / inflight from the repo scan, but **breaks** exceljs's streaming `WorkbookWriter` (`input source must be valid Stream or Buffer instance`), and it would not reach consumers anyway. Caught by a smoke test, then reverted |
| Replace or fork `exceljs` | Removes every remaining finding, but it is the CSV/Excel core and not hotfix material. Tracked below |
| Raise `engines` to drop Node 20 (EOL 2026-04-30) | A breaking change; not allowed in a patch release |

## Static analysis findings (Snyk Code)

The same 6 findings as on 2026-10-27, at the same locations: `app.controller.ts:158` (high), `file-parser.service.ts:107` / `:159` (medium), `cli/index.ts:354` / `:381` / `:426` (low). The verdicts in the [2026-10-27 report](2026-10-27-snyk-security-audit.md#static-analysis-findings-snyk-code) still apply. The new `zip.functions.ts` adds no findings.

## Tooling fixes

| Change | Why |
| --- | --- |
| `.snyk` rewritten to the v1.25.0 schema | Snyk rejected the file (`SNYK-POLICY-0002`, HTTP 422): `exclude` was a list instead of `exclude: { global: [...] }`, and `failThreshold` is not a policy key. At the time of this audit, every `snyk test` failed before scanning, and CI hid it with `continue-on-error`. `org`, `failThreshold` and `language-settings.javascript` moved to comments that point at the matching CLI flags |
| Overrides capped with `^` | Stops a future major from slipping in (see glob 13 above) |
| `test/zip.spec.ts` | No test covered ZIP creation before. It covers the round trip, DEFLATE compression, skipped missing files and write errors |

## Verification

```text
pnpm run check:ci                         biome ci ✔ (229 files)
pnpm run type-check                       tsc ✔
pnpm run test:cov                         10 suites / 149 tests ✔ (zip.functions.ts 100 %)
pnpm run build                            ✔ (package + dashboard)
pnpm --filter @numsy/website run build    ✔
pnpm snyk:test --org=shreesharma07        2 projects, 0 vulnerable paths (4 ignored with reasons)
pnpm audit / pnpm audit --prod            0 open (2 / 1 audited exceptions)
```

Node LTS matrix (official portable builds, SHA-256 checked against `SHASUMS256.txt`):

| Node | Line | Jest | Dependency smoke tests | CLI `process --bundle -f xlsx` |
| --- | --- | --- | --- | --- |
| 20.20.2 | Iron (EOL 2026-04-30, still in `engines`) | 149/149 ✔ | 6/6 ✔ | ✔ |
| 22.24.0 | Jod (LTS) | 149/149 ✔ | 6/6 ✔ | ✔ |
| 24.24.0 | Krypton (LTS, CI runtime) | 149/149 ✔ | 6/6 ✔ | ✔ |
| 26.15.0 | Lithium (LTS) | 149/149 ✔ | 6/6 ✔ | ✔ |

The dependency smoke tests run against the installed tree:

- archiver 5 (exceljs): `file()`, `glob()` (readdir-glob 3 + minimatch 11) and `directory()`
- `archiver-utils` `file.expand()`
- exceljs's streaming `WorkbookWriter`: 500 rows written, then read back
- `writeBuffer` + `load`

End to end on the built package:

- CLI `process --bundle` gives a ZIP with 4 entries whose content checks out.
- Dashboard API: `POST /api/upload` → `GET /api/download/:id` gives a ZIP with 3 entries.
- Packed tarball installed with npm into an empty project: `require('numsy')` loads (116 exports) and the `numsy validate` CLI runs.

## Release recommendation

| Artifact | Version | How | Why this version |
| --- | --- | --- | --- |
| `numsy` (npm) | **2.2.2** | Merge to `main`; semantic-release publishes from the `fix:` commits to `latest` | Patch on the supported 2.x line (see `SECURITY.md`). No API change, `engines` unchanged (`>=20`), verified on Node 20/22/24/26 |
| Website | **1.2.1** | Merge to `main`; `pages.yml` deploys (`website/**` and `pnpm-lock.yaml` changed) | Fixes the critical and high react-router advisories in the shipped bundle |

## Follow-ups

- **exceljs is the remaining risk.** 4.4.0 is the latest release, and every remaining consumer finding comes from it. Evaluate a maintained replacement or fork for 3.0.
- **Node 20 is end of life.** Raise `engines` to `>=22` in the next major, and add a 22/24/26 test matrix to `main.yml` (CI tests only Node 24 today).
- Make the CI Snyk step fail loudly. Right now `continue-on-error: true` hides errors such as the broken policy. Pass `--org=shreesharma07`, and add a consumer-view job that packs, installs and runs `snyk test`.
- Revisit the jszip ignore by 2027-03-16, or sooner when a fix ships.
- Update the Socket badge in `SECURITY.md` / `README.md` to 2.2.2 after the release.
- Carried over from 2026-10-27: add the `SNYK_TOKEN` repository secret, and rotate the Snyk token that was shared during that audit.

## How to rerun

```bash
export SNYK_TOKEN=…            # or: snyk auth
pnpm snyk:test --org=shreesharma07
pnpm snyk:code --org=shreesharma07
pnpm audit && pnpm audit --prod

# Consumer view (what the Snyk badge and package page measure)
pnpm pack --pack-destination /tmp/numsy-pack
mkdir /tmp/numsy-consumer && cd /tmp/numsy-consumer && npm init -y
npm i /tmp/numsy-pack/numsy-*.tgz --ignore-scripts
snyk test --org=shreesharma07
```
