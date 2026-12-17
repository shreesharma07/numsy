# <img src="../../assets/icons/setup.svg" width="28" alt="" /> Development

[Docs](../README.md) › Maintaining Numsy › Development

## Setup

| Requirement | Version |
| --- | --- |
| Node.js | 26 for development: tests need ≥ 24.9 (Jest loads the ESM-only NestJS 12 through `require(esm)`), releases need ≥ 26.13 (semantic-release 26). The package itself supports `^20.19.0 \|\| >=22.12.0` |
| pnpm | 12 (`packageManager: pnpm@12.15.0`); settings, overrides and build approvals live in `pnpm-workspace.yaml` |

```bash
git clone https://github.com/shreesharma07/numsy.git && cd numsy
pnpm install          # also installs husky hooks
pnpm validate         # Biome + type-check + tests
```

## Scripts

| Area | Script | Does |
| --- | --- | --- |
| Build | `pnpm build` | swc → `dist/`, `tsc --emitDeclarationOnly`, then `build:dashboard` |
| | `pnpm build:dashboard` | Dashboard UI (`website/local`) → `dist/dashboard` |
| Run | `pnpm cli -- <args>` | CLI from source |
| | `pnpm serve` / `pnpm serve:prod` | Dashboard server from source / from `dist` (port 6789) |
| | `pnpm dev` | nodemon watch mode |
| Quality | `pnpm check` | Biome lint + format with fixes |
| | `pnpm check:ci` | Biome, read-only (CI) |
| | `pnpm type-check` | `tsc --noEmit` |
| | `pnpm validate` | `check:ci` + `type-check` + `test` |
| Tests | `pnpm test` · `test:watch` · `test:cov` · `test:e2e` | Jest: engine, CLI, dashboard API, library |
| | `pnpm test:ui` | Playwright: local dashboard + website playground (build both first) |
| | `node scripts/benchmark.js` | [Performance](../guides/performance.md) benchmark on synthetic data |
| Security | `pnpm audit:check` · `pnpm snyk:test` | Dependency scans |
| Release | `pnpm release:dry` · `release:preview` | Preview the next version |
| | `pnpm verify:package` | Check the npm tarball: library, engine and dashboard present; no `website/`, `src/`, `e2e/`, `docs/` |
| npm | `pnpm npm:check` · `npm:fix-cooldown` | Registry status / [cooldown fix](releasing.md#troubleshooting) |
| Website | `pnpm --filter @numsy/website dev` | Docs site on Vite |
| | `pnpm --filter @numsy/website deploy:cloudflare` | Build and deploy the site to Cloudflare Pages |

## Tooling

| Tool | Config | Notes |
| --- | --- | --- |
| [Biome](https://biomejs.dev) | `biome.json` | Lint + format; single quotes, trailing commas, 100 cols, LF |
| TypeScript | `tsconfig.json`, `tsconfig.build.json`, `tsconfig.spec.json` | Strict null checks, no implicit any |
| swc | `.swcrc` | CommonJS, ES2021, decorators for NestJS |
| Jest | `package.json#jest` | `ts-jest`, specs in `test/` |
| commitlint | `commitlint.config.js` | Conventional Commits, subject ≤ 100 chars |
| Editor | `.vscode/` | Biome as default formatter, fix-on-save |

## Git hooks

| Hook | Runs |
| --- | --- |
| `pre-commit` | lint-staged → `biome check --write` + related Jest tests on staged files |
| `commit-msg` | commitlint |
| `pre-push` | commitlint (since the remote branch or fork point) → lint → type-check → tests → build |

> [!TIP]
> In commit bodies, write hex colours without `#` (e.g. `FF4D6D`). The commit parser treats `#…` as an issue reference and moves the rest of the body into the footer, which then fails the 100-character footer rule.
