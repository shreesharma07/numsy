# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.0](https://github.com/shreesharma07/numsy/compare/v2.2.2...v3.0.0) (2026-12-17)

### ⚠ BREAKING CHANGES

* **deps:** numsy now requires Node.js ^20.19.0 || >=22.12.0 (was >=20). The dashboard
  (`numsy dashboard`, `serve`) runs on NestJS 12, which is ESM-only and needs `require(esm)`.
  Node 20.0-20.18 and 22.0-22.11 must upgrade. The library API, the CLI commands and the
  `numsy/engine` / `numsy/parser` entry points are unchanged.

### ✨ Features

* **website:** add a Performance page with the benchmark results, linked across the site ([cbf5cc5](https://github.com/shreesharma07/numsy/commit/cbf5cc5ab42868009e08879bc8eed0b7fafeb3a3))

### 🐛 Bug Fixes

* **security:** patch `vite` remote code execution and `minimatch` cache-key bypass ([ccb0ae8](https://github.com/shreesharma07/numsy/commit/ccb0ae8c0e1c299ad63d6b0f935023ed27f45b23))

### 📚 Documentation

* **maintainers:** document the Node 26 toolchain and the local release steps ([3578c78](https://github.com/shreesharma07/numsy/commit/3578c784667eec0351fa9bc1da2cb6f63daf84ea))
* **readme:** refresh the benchmark on the current machine and note the 3.0 Node.js floor ([7de8402](https://github.com/shreesharma07/numsy/commit/7de84027fea068a28043489e5acb292abb7b5fec))
* **readme:** track the latest release in the Socket and Snyk badges ([706f26e](https://github.com/shreesharma07/numsy/commit/706f26e164537adf0d36479bf829467e6c583196))
* **security:** add the 2026-12-17 dependency upgrade audit report ([6319425](https://github.com/shreesharma07/numsy/commit/6319425cdd10d94b36f8207b4f89921970604912))

### ✅ Tests

* **jest:** run Jest with `--experimental-vm-modules` so it can load ESM-only packages ([f692e6b](https://github.com/shreesharma07/numsy/commit/f692e6bbd6b4d5be5bfdd86b2f55a328d73ffa40))

### 🏗️ Build System

* **deps:** upgrade to NestJS 12 and the latest tooling, require Node ^20.19.0 || >=22.12.0 ([73c230b](https://github.com/shreesharma07/numsy/commit/73c230b2f250960d13631397ae7823ea53fc8452))

### 👷 CI/CD

* **release:** run the release job on Node 26 for semantic-release 26 ([b34b3c4](https://github.com/shreesharma07/numsy/commit/b34b3c43775792ebd072a4a1bd006f1754d2c791))

### 🔧 Chores

* **bench:** report the median of `--runs=N` and label results with the Numsy version ([f21e541](https://github.com/shreesharma07/numsy/commit/f21e54137bcb79ac1793e94c22394d4382a986dc))
* **scripts:** read npm 12 `npm pack --json` output in `verify-package` ([87499f4](https://github.com/shreesharma07/numsy/commit/87499f45f30f6632c3084cd71e9f965f074e4f3d))

## [2.2.2](https://github.com/shreesharma07/numsy/compare/v2.2.1...v2.2.2) (2026-12-17)

### 🐛 Bug Fixes

* **security:** replace `archiver` with `jszip`, patch advisories, repair the Snyk policy ([4762753](https://github.com/shreesharma07/numsy/commit/47627539a800b7e33d4d9ddca09221b75dc3e3ba))

### 📚 Documentation

* **readme:** restructure into grouped badges and consistent sections ([78b9d6e](https://github.com/shreesharma07/numsy/commit/78b9d6e2966a3593092592d1b49969b6d689c84d))
* **security:** add the 2026-12-16 Snyk audit report ([28ab9ff](https://github.com/shreesharma07/numsy/commit/28ab9ff479aada1cb131313b271112f70f9438db))

## [2.2.1](https://github.com/shreesharma07/numsy/compare/v2.2.0...v2.2.1) (2026-10-27)

### 🐛 Bug Fixes

* **security:** patch `multer` and `unzipper`, fix Snyk scripts and policy ([856794d](https://github.com/shreesharma07/numsy/commit/856794d91e0aaa44e5823dca521bf9607b0548bb))

## [2.2.0](https://github.com/shreesharma07/numsy/compare/v2.1.1...v2.2.0) (2026-10-23)

### ✨ Features

* **dashboard:** redesign the local REST API and Health pages, add website analytics ([0a85b4e](https://github.com/shreesharma07/numsy/commit/0a85b4e59611b60f9839ef17792ff9acfb807205))

## [2.1.1](https://github.com/shreesharma07/numsy/compare/v2.1.0...v2.1.1) (2026-10-23)

### 🐛 Bug Fixes

* **website:** create `src/generated` before writing the icon subset ([1409469](https://github.com/shreesharma07/numsy/commit/140946957f44a76e5f5d31f7c9f1811b774c5b30))

### 📚 Documentation

* **credits:** credit Cloudflare for hosting and deployments ([a48f7ff](https://github.com/shreesharma07/numsy/commit/a48f7ffd47983385e9c4eeaaf28a61865f8c5472))
* **readme:** show live Badgen badges for npm, GitHub and the project ([d7f80bc](https://github.com/shreesharma07/numsy/commit/d7f80bc20ba032d32788ab6cf7acb45c1c806c4e))

### 🏗️ Build System

* **deps:** refresh dependencies within their ranges ([56ded5e](https://github.com/shreesharma07/numsy/commit/56ded5eed044424b65b7ebac302f1aa7697ebca6))

## [2.1.0](https://github.com/shreesharma07/numsy/compare/v2.0.0...v2.1.0) (2026-10-23)

### ✨ Features

* **cli:** add filter and output flags and the `numsy dashboard` command ([1bc9add](https://github.com/shreesharma07/numsy/commit/1bc9add50e39f8c14d8b57af124b6f4cbf10e5c7))
* **dashboard:** add the dashboard UI shared by `numsy dashboard` and the playground ([88d086a](https://github.com/shreesharma07/numsy/commit/88d086a9beb0772bce3edba7ae36e072fbb12c5a))
* **engine:** add a browser-safe `src/engine` shared by library, CLI and UI ([0fc26cc](https://github.com/shreesharma07/numsy/commit/0fc26cc12e4adacdb8de769ea7a8c917b6738490))
* **package:** export the browser-safe engine as `numsy/engine` ([ea68be0](https://github.com/shreesharma07/numsy/commit/ea68be0563ea7e189e2a675c2839aeb64efe0659))
* **package:** publish as `numsy` with the local dashboard bundled ([7109cf8](https://github.com/shreesharma07/numsy/commit/7109cf83d22a2be8ea90897d6023d7a2cbc16a52))
* **server:** serve the dashboard on `localhost:6789` with a session-based REST API ([5605340](https://github.com/shreesharma07/numsy/commit/56053400bb6f6e068a45e6e544bb596b031f2f31))
* **website:** run the playground on the shared dashboard and add a privacy page ([ec28c41](https://github.com/shreesharma07/numsy/commit/ec28c41d6a164d0b67ee5cf40a858b00c4a687a5))

### 🐛 Bug Fixes

* **engine:** pick the hinted phone column that actually holds numbers ([0bdbfa3](https://github.com/shreesharma07/numsy/commit/0bdbfa3796fe68c7578e59d5c756ca32382ffc8b))
* **server:** keep legacy upload scratch files in a private per-process directory ([f2ed80b](https://github.com/shreesharma07/numsy/commit/f2ed80be0aa026c79db155aa1030a858a62413f8))

### 📚 Documentation

* add the Socket security badge to README and SECURITY ([6e89d86](https://github.com/shreesharma07/numsy/commit/6e89d8694954651f75782ac798e99c332db7d0fe))
* document `numsy`, the local dashboard, filters, performance and privacy ([5fab9a2](https://github.com/shreesharma07/numsy/commit/5fab9a2975d3412777e2d0267d14ada4c4ceddd7))

## [2.0.0](https://github.com/shreesharma07/numsy/compare/v1.1.0...v2.0.0) (2026-10-23)

### ⚠ BREAKING CHANGES

* **deps:** Node.js 20 or newer is now required (previously 18.3).
The bundled web server now runs on NestJS 11 and Express 5.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

### ✨ Features

* **cli:** add `numsy` CLI with JSON, CSV, Markdown, Excel and text output ([3c35ba7](https://github.com/shreesharma07/numsy/commit/3c35ba73a9b8378b3f3299e11e348d62c95bcf24))
* **core:** add in-memory `analyzeFile()` API and silent logging ([42187e6](https://github.com/shreesharma07/numsy/commit/42187e6f9860c0b5872cda62457690e13ef88f21))
* **export:** add JSON, CSV, Markdown, Excel and text exporters ([bcce769](https://github.com/shreesharma07/numsy/commit/bcce7693f27a7b4d88b5ec18af64d99164efe505))

### 🐛 Bug Fixes

* **cli:** strip terminal control characters from file contents in output ([204ef36](https://github.com/shreesharma07/numsy/commit/204ef364c7f8d786c488d222648974f8b12918ee))
* **package:** point `exports` at files the build actually emits ([84292c0](https://github.com/shreesharma07/numsy/commit/84292c09b01e0cf7d908be15124acea462217374))
* **package:** stop publishing the release tarball inside `dist/` ([75ec81e](https://github.com/shreesharma07/numsy/commit/75ec81e431b0054c7398942fdf44f2028291e23a))
* **phone:** extract numbers written with spaces, dashes or a +91 prefix ([0b531ce](https://github.com/shreesharma07/numsy/commit/0b531cef6d05f2e4a9b70ec8c1361448100cc027))
* **serve:** stop serving the REST API under a doubled `/api/api` prefix ([7e04a63](https://github.com/shreesharma07/numsy/commit/7e04a632034abef5c622e8e1478bd602249a5663))

### 📚 Documentation

* credit Claude and Claude Code for building the v1.2 work ([0a6fb41](https://github.com/shreesharma07/numsy/commit/0a6fb418eb0447dedea58226aa7fdb48c9edbe80))
* **maintainers:** Mermaid architecture diagrams and website hosting guide ([4a74baf](https://github.com/shreesharma07/numsy/commit/4a74baf5f6b43b3e7108b4b8f94f57a6288767ac))
* point website links to numsy.pages.dev ([003518a](https://github.com/shreesharma07/numsy/commit/003518a2658774b6fbd2779e087cb949a10bfd46))
* **readme:** link documentation sections to their website pages ([3ea3153](https://github.com/shreesharma07/numsy/commit/3ea31535d929891011fe13eab72ab98768f90490))
* **releasing:** document milestone and audit tag conventions ([8194b74](https://github.com/shreesharma07/numsy/commit/8194b7488e154f6146beffa938c40a4920e037b9))
* replace 27 legacy docs with a structured guide set ([338256f](https://github.com/shreesharma07/numsy/commit/338256f907b6532fb693bbb12189f30bfbac714f))
* restyle README and community docs with a shared branded layout ([45f8846](https://github.com/shreesharma07/numsy/commit/45f8846210a737f99ad33c20491b6d9058872601))

### ♻️ Code Refactoring

* **public:** split server pages into pages/ and assets/, drop unused backups ([e4fa921](https://github.com/shreesharma07/numsy/commit/e4fa921a8e29ac0404650d30a7648f822e3e4693))

### 🏗️ Build System

* **deps:** move to pnpm 12 and Node 20+, upgrade dependencies and fix audit findings ([3235bdc](https://github.com/shreesharma07/numsy/commit/3235bdc362e7d56d12c6544ac0ddcf2dff358d30))
* **deps:** pin conventional-changelog-conventionalcommits to 9.x for release notes ([268a3b9](https://github.com/shreesharma07/numsy/commit/268a3b95b7ebbb8ba6cd578ce35818d3fb856db5))
* **deps:** update dependencies within their semver ranges via `pnpm up -r` ([ef8b7f9](https://github.com/shreesharma07/numsy/commit/ef8b7f9f4e93052232c6d007ffbb71e62a8191c3))

# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.1.0](https://github.com/shreesharma07/numsy/compare/v1.0.0...v1.1.0) (2026-03-09)

### ✨ Features

- enhance server startup logging and configuration ([942063e](https://github.com/shreesharma07/numsy/commit/942063e66b810f929580a4b8c52fae7b09931da1))
- **files,api:** add automatic file cleanup service and improve file handling security ([ce3a21b](https://github.com/shreesharma07/numsy/commit/ce3a21b99271bb8bd72b4b7c71bc9345b66c5ccd))
- Increase maximum file size limit to 50MB and update related configurations ([fc08268](https://github.com/shreesharma07/numsy/commit/fc0826881abcde682de41371270b30891d2af862))

### 🐛 Bug Fixes

- **ui:** adjust panel height and remove outdated file processing feature ([cdde31a](https://github.com/shreesharma07/numsy/commit/cdde31a1ac22cd4fc527cfc107e205c730e86feb))

## 1.0.0 (2026-03-09)

### ✨ Features

- add comprehensive name field variations and enhance phone validation ([da3ade4](https://github.com/shreesharma07/numsy/commit/da3ade4c0eb20ce635cea161b5fc9a9add48c7b9))
- add display name to package.json for better visibility ([2e06bad](https://github.com/shreesharma07/numsy/commit/2e06bad49a08c900ca4c3af758435c621eba0698))
- add pnpm overrides for dependency version management ([e39346d](https://github.com/shreesharma07/numsy/commit/e39346d5f6d3c0b6b0a812c6ac2a59762ca65163))
- add release preview script for local testing ([18729c7](https://github.com/shreesharma07/numsy/commit/18729c7c1d0c008ebc7ae46e96329aedbd7674a2))
- add utility functions for file operations and enhance file processing ([ba9c903](https://github.com/shreesharma07/numsy/commit/ba9c903592bbcf5c0056268f9f3d8ad91e024e08))
- add Vite configuration with Codecov plugin for bundle analysis ([2be29c7](https://github.com/shreesharma07/numsy/commit/2be29c7d8a38e6823874e7e806d8ef911360fa8a))
- consolidate CI workflows into main.yml and enhance pre-push validation checks ([44a953b](https://github.com/shreesharma07/numsy/commit/44a953ba4d01ba3e86ea54ab35db9e400a7a8693))
- **docs:** Add comprehensive implementation and quick start guides for Numsy package ([d05ad2c](https://github.com/shreesharma07/numsy/commit/d05ad2c257c1b4fe42c48af30dd73027ba1ca84a))
- enable CI/CD automation ([e5e1732](https://github.com/shreesharma07/numsy/commit/e5e1732bc51a20c9313429ebd7c349a728597f2e))
- enhance file processing with path validation and security checks ([f0ed59e](https://github.com/shreesharma07/numsy/commit/f0ed59ef46f35a217bf200c907713979298cbcb0))
- enhance server CLI with command line argument parsing and help display ([8839b2a](https://github.com/shreesharma07/numsy/commit/8839b2aaa1bd683451f5eb8b3c9f640708d9baf4))
- implement automated NPM cooldown handling and enhance version bumping scripts ([ee96cdb](https://github.com/shreesharma07/numsy/commit/ee96cdbe70a157789e7b2931d31aed57df74df34))
- implement semantic-release for automated versioning and publishing ([99ff93d](https://github.com/shreesharma07/numsy/commit/99ff93d66eb5eb72a8d43f0591c3d3f9e54c5c8d))
- rebrand Number Processor to 🔢 Numsy across documentation and codebase ([26a73fc](https://github.com/shreesharma07/numsy/commit/26a73fc1a19b66e0ca7e17cc6b1c5dbabce29c76))
- rename project to "Numsy" and update README ([15cf7c0](https://github.com/shreesharma07/numsy/commit/15cf7c0add16b3cf4062111902cce7778209fee4))
- update .gitignore to include additional codecov files and checksum ([183a40b](https://github.com/shreesharma07/numsy/commit/183a40b57827e4d38749e542d1e295928c795b57))
- update dependencies for semantic-release and NestJS integration ([fe09066](https://github.com/shreesharma07/numsy/commit/fe0906631bf115a08ca054ccb7f340028d73a905))
- update output file naming conventions and enhance ZIP file creation in FileProcessor ([8396f90](https://github.com/shreesharma07/numsy/commit/8396f9089ea39270b74fbe69363403cc7dfdd7de))
- update package name for better organization ([2d291c5](https://github.com/shreesharma07/numsy/commit/2d291c5368af79d8d800f5187d74704f21cba057))
- update package name to include scope for better organization ([1797c03](https://github.com/shreesharma07/numsy/commit/1797c03bee2fd912a15fd52b02e2804d047fc395))
- update semantic-release workflow and add GitHub Secrets configuration guide ([b7e49ac](https://github.com/shreesharma07/numsy/commit/b7e49acb63f1c671983a9f8f4517fca84dbc645d))

### 🐛 Bug Fixes

- correct indentation in CI workflow documentation for clarity ([ef3f487](https://github.com/shreesharma07/numsy/commit/ef3f4874ff75fdc1fb8221ba461aa0972b7eded4))
- **docs:** Update paths and package names in documentation for consistency ([357edf0](https://github.com/shreesharma07/numsy/commit/357edf075a4f3973b325234d50d7cd6ad86d94a2))
- enhance email validation regex and improve file cleanup logic ([1379f3d](https://github.com/shreesharma07/numsy/commit/1379f3d2cfa3f59c2e23d56d031fd71b8ef0f95f))
- enhance security by sanitizing inputs and preventing XSS attacks ([9570e87](https://github.com/shreesharma07/numsy/commit/9570e87a87cedf01ee60eca4e84cc641c279c321))
- enhance security by validating file paths to prevent path traversal vulnerabilities ([b63627a](https://github.com/shreesharma07/numsy/commit/b63627a677e438754f8cf1c6b9344477b822da7e))
- enhance security for download endpoint by sanitizing ID and preventing path traversal ([1fdfd69](https://github.com/shreesharma07/numsy/commit/1fdfd69bdd3c19e89fa17105fde2a4f7969cabbe))
- resolve ESLint configuration for test files ([6e0851b](https://github.com/shreesharma07/numsy/commit/6e0851bf575881eb0c4dd38e037cf6508234aedf))
- resolve semantic-release CI issues ([5079f27](https://github.com/shreesharma07/numsy/commit/5079f27b8523cbd769be852bc032168ab514d768))
- standardize quotes and enhance Snyk commands in CI workflows ([dc2f88d](https://github.com/shreesharma07/numsy/commit/dc2f88d094d8360e6265737632d916c9f8dd515e))
- streamline e2e test setup by removing redundant afterAll hook ([189344e](https://github.com/shreesharma07/numsy/commit/189344e32a480dc55b594bc795990ffa28647e20))
- update CI and security workflows for branch consistency and formatting ([f0d5074](https://github.com/shreesharma07/numsy/commit/f0d50744ff3838d691007c7768d569b1b45adfee))
- update repository URLs in package.json for consistency ([9953c0b](https://github.com/shreesharma07/numsy/commit/9953c0bc0b652dc215093654e59041e7d00228ae))

### ♻️ Code Refactoring

- code structure for improved readability and maintainability ([96731ea](https://github.com/shreesharma07/numsy/commit/96731ea402a0a77161db97378fd5dbe0a5d58aba))
- replace XLSX with ExcelJS for Excel file parsing ([91d9e50](https://github.com/shreesharma07/numsy/commit/91d9e50adbdd3b2f817ddd1a09a685bfa002f0a4))

## [1.0.0] - 2026-03-06

### ✨ Features

#### Core Package

- Complete refactoring into professional npm package "numsy"
- Class-based architecture with Numsy, Parser, PhoneValidator, FileProcessor
- Modular structure with common folder (interfaces, functions, helpers)
- Multiple import styles (default, named, path-based exports)

#### Phone Number Processing

- Phone number validation for Indian mobile numbers (10-digit starting with 6-9)
- Smart phone column detection algorithm
- Automatic phone number sanitization (remove spaces, hyphens, country codes)
- Batch validation support
- Multiple number extraction from text

#### File Processing

- CSV file parsing support with automatic encoding detection
- Excel file parsing (.xlsx, .xls) support
- ZIP file generation for processed results
- Separate valid and invalid number categorization
- Real-time processing status display

#### Developer Experience

- SWC integration for fast compilation (~100ms for 24 files)
- Nodemon support for auto-reload development
- CLI server with dynamic port assignment (--port, --page options)
- Enhanced type system with comprehensive enums and utility types

### 🔒 Security

- Snyk integration for automated vulnerability scanning
- CodeQL static code analysis in CI/CD
- Pre-commit hooks for automated security checks
- Dependency audits automated in CI pipeline
- Branch protection enforced on main and develop branches
- Security policy and vulnerability reporting process

### 🚀 CI/CD

- Comprehensive CI pipeline (lint, test, build, security scan)
- Security monitoring with daily automated scans
- **Semantic release** for automated versioning and changelog generation
- Multi-platform testing (Ubuntu, Windows × Node 18, 20)
- Code coverage reporting with Codecov integration
- Automated NPM publishing on release

### 📚 Documentation

- Git Flow guide with complete branching strategy
- Release management guide with semantic-release
- Setup guide with comprehensive environment setup
- Security policy with vulnerability reporting
- Structured pull request template
- Code of Conduct for community guidelines
- API documentation with usage examples

### 🛠️ Development Tools

- Husky pre-commit, pre-push, and commit-msg hooks
- Lint-staged for efficient staged file linting
- Commitlint for conventional commit validation
- Prettier for code formatting
- ESLint with TypeScript rules
- Semantic-release for automated releases

### 🐛 Bug Fixes

- Fixed TypeScript nullable type issues in phone validator
- Resolved optional chaining errors in file parser
- Added `*.tsbuildinfo` to .gitignore for build cache cleanup

### ⚡ Performance

- SWC compiler provides 20x faster builds compared to tsc
- Test parallelization with multi-worker execution
- Smart caching with pnpm store and GitHub Actions

### 📦 Package Configuration

- NPM-ready with proper exports and .npmignore
- Full TypeScript declarations included
- CommonJS and ESM format support
- Repository URL: <https://github.com/shreesharma07/numsy>

### Testing

- Unit tests for all core services
- E2E tests for API endpoints
- Jest v29.7.0 test framework
- 42 passing tests with >80% coverage target

---

## Pre-1.0.0

Initial development phase before standardized releases. All features were developed and stabilized for the 1.0.0 release.
