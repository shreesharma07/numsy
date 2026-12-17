<div align="center">
  <img src="assets/brand/numsy-app-icon.svg" width="64" alt="Numsy" />
  <h1>Security Policy</h1>
  <p>How to report a vulnerability, what to expect, and how to run Numsy safely.</p>
  <p>
    <a href="README.md">README</a> ·
    <a href="CONTRIBUTING.md">Contributing</a> ·
    <a href="CODE_OF_CONDUCT.md">Code of Conduct</a> ·
    <a href="SECURITY.md"><b>Security</b></a> ·
    <a href="https://numsy.pages.dev/">Website</a>
  </p>
</div>

---

## <img src="assets/icons/supported.svg" width="22" alt="" /> Supported versions

| Version | Supported |
| --- | :-: |
| 2.x | ✅ |
| < 2.0 | ❌ |

Fixes ship as patch releases of the latest 2.x. Install with `npm i numsy@latest`; the old `@numsy/numsy` package is deprecated.

## <img src="assets/icons/report.svg" width="22" alt="" /> Reporting a vulnerability

> [!CAUTION]
> **Do not open a public issue.** Report privately through [GitHub private vulnerability reporting](https://github.com/shreesharma07/numsy/security/advisories/new).
> If that's unavailable, ask for a private channel via [shrikumarsharma.in](https://shrikumarsharma.in), and leave exploit details out of that first message.

Please include:

- **Version** and how you installed it (npm, global CLI, source)
- **Component**: library, CLI, `numsy dashboard`, or the website playground
- **Steps to reproduce**, ideally with a minimal input file and no real personal data
- **Impact**, as you understand it

## <img src="assets/icons/timeline.svg" width="22" alt="" /> What to expect

| Stage | Target |
| --- | --- |
| Acknowledgement | ≤ 3 working days |
| Initial assessment | ≤ 7 days |
| Fix for confirmed issues | typically ≤ 30 days |

You'll get progress updates, credit in the release notes (unless you'd rather stay anonymous), and coordinated disclosure.

## <img src="assets/icons/model.svg" width="22" alt="" /> Security model

| Area | What Numsy does | What you should do |
| --- | --- | --- |
| **Data** | Library, CLI and dashboard run locally and make no network calls; nothing is stored, sold, shared or used for AI training | Treat phone numbers as personal data (e.g. India's DPDP Act 2023) |
| **`numsy dashboard`** | Binds to `127.0.0.1`, same-origin only, rejects foreign `Host` headers (DNS rebinding), parses uploads in memory; legacy `/api/upload` files live in a private `0700` temp folder | It has no authentication: use `--host` only on trusted networks, never on the internet |
| **Website playground** | Runs the engine in a Web Worker; files never leave the browser | No action needed |
| **CSV output** | Neutralises formula cells (`=`, `@`, non-numeric `+`/`-`); keeps `+91 …` intact | Still be careful opening untrusted files in spreadsheets |
| **Terminal output** | Strips control characters from file contents before printing | No action needed |

## <img src="assets/icons/deps.svg" width="22" alt="" /> Dependencies

[![Socket Badge](https://badge.socket.dev/npm/package/numsy)](https://badge.socket.dev/npm/package/numsy)

CI runs `pnpm audit`, Snyk, CodeQL and dependency review. Vulnerable transitive packages are pinned through `overrides` in `pnpm-workspace.yaml`. Accepted risks are documented: Snyk ignores in `.snyk` and pnpm exceptions in `auditConfig`.

`overrides` only apply inside this repository; npm does not apply them when you install `numsy`. Fixes that must reach users change `dependencies` instead.

The latest audit ([2026-12-16 Snyk report](docs/reports/2026-12-16-snyk-security-audit.md)) leaves **0 open issues** in the repository scans. A fresh `npm i numsy@2.2.2` reports 6 medium/low advisories (8 in 2.2.1). All of them sit inside `exceljs@4.4.0`, the latest release, and none is reachable from Numsy's code paths. The report explains each one.

The [2026-12-17 dependency upgrade audit](docs/reports/2026-12-17-dependency-upgrade-audit.md) covers the move to NestJS 12 for 3.0. It found 0 open issues and fixed two new dev-only advisories (`vite`, `minimatch`). The consumer view stays at the same 6. Earlier audit: [2026-10-27](docs/reports/2026-10-27-snyk-security-audit.md).

Run the same checks locally:

```bash
pnpm security:check   # pnpm audit + Snyk open source scan
pnpm snyk:code        # Snyk static analysis
```

---

<p align="center">
  <img src="assets/brand/numsy-app-icon.svg" width="28" alt="" /><br />
  <sub>Built by <a href="https://shrikumarsharma.in">Shri Kumar Sharma</a> with <a href="https://claude.com/claude-code">Claude Code</a> · <a href="https://github.com/shreesharma07">GitHub</a> · <a href="https://www.linkedin.com/in/shreesharma07/">LinkedIn</a></sub>
</p>
