# <img src="../../assets/icons/release.svg" width="28" alt="" /> Releasing

[Docs](../README.md) › Maintaining Numsy › Releasing

Releases are fully automated with [semantic-release](https://semantic-release.gitbook.io). **Never bump `version` by hand.**

## Flow

```text
push to main → CI validates → semantic-release reads commits since the last tag
            → decides the version → updates CHANGELOG.md + package.json
            → commits "chore(release): x.y.z [skip ci]" → tags vX.Y.Z
            → creates the GitHub release → npm publish
```

## Version rules

| Commit type | Release |
| --- | --- |
| `BREAKING CHANGE:` footer | major |
| `feat` | minor |
| `fix` · `perf` · `refactor` · `docs` · `build` · `revert` | patch |
| `chore` · `ci` · `test` · `style` | none |

## Channels

| Branch | npm dist-tag | Example |
| --- | --- | --- |
| `main` | `latest` | `1.2.0` |
| `develop` | `beta` | `1.3.0-beta.1` |
| `release/*` | `rc` | `1.3.0-rc.1` |

## Before you merge

```bash
pnpm release:preview     # summarise the commits that will ship
pnpm release:dry         # dry-run semantic-release (needs GITHUB_TOKEN)
pnpm build && pnpm verify:package   # tarball must contain dist/ and nothing from website/ or src/
```

## Releasing locally

GitHub Actions is currently disabled for the repository, so releases run from a maintainer machine on Node.js ≥ 26.13 (semantic-release 26). On an up-to-date `main`:

```bash
pnpm install --frozen-lockfile && pnpm build && pnpm verify:package

# Version, CHANGELOG, release commit, vX.Y.Z tag and GitHub release.
# The release commit is pushed to main through the admin bypass of the `main: pull requests` ruleset.
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=tag.gpgsign GIT_CONFIG_VALUE_0=false \
GITHUB_TOKEN="$(gh auth token)" pnpm exec semantic-release --no-ci

# Publish the tarball attached to the GitHub release; the npm account requires 2FA for writes
npm publish ./release/numsy-X.Y.Z.tgz --otp=<code from your authenticator>
```

- `tag.gpgsign=false` is set for that one command only: with a global `tag.gpgsign = true`, semantic-release's plain `git tag` stops with `fatal: no tag message?`. Release tags stay lightweight, like every `v*` tag so far
- Keep the `./` in front of the tarball path: npm 12 reads `release/…` as a GitHub `user/repo` shorthand (`EALLOWGIT`)
- `--otp` is needed because publishing from a non-interactive shell cannot complete npm's browser 2FA prompt (`EOTP`)
- Clear old `release/*.tgz` first: the GitHub plugin uploads every tarball in that folder

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `fatal: no tag message?` during semantic-release | A global `tag.gpgsign = true`. Rerun with the `GIT_CONFIG_*` override above. If the release commit was already pushed, tag it with `git -c tag.gpgsign=false tag vX.Y.Z <sha>`, push the tag, then create the GitHub release by hand |
| `Missing helper: "conventional-changelog-conventionalcommits requires conventional-changelog-writer@9 …"` | The preset and `@semantic-release/release-notes-generator` majors don't match. Preset 10 needs release-notes-generator ≥ 15 |
| `E403 … cannot publish over previously published version` | That version exists. Land a new `fix`/`feat` commit so semantic-release picks the next one |
| npm 24-hour cooldown after an unpublish | `pnpm npm:fix-cooldown [patch\|minor\|major]` bumps and commits with `[skip ci]` |
| `ENEEDAUTH` / `E401` in CI | Recreate `NPM_TOKEN` as an automation token |
| No release happened | Only `chore`/`ci`/`test`/`style` commits since the last tag, or the head commit contains `[skip ci]` |
| Check what's live | `pnpm npm:check` |

## Milestone & audit tags

Besides the `vX.Y.Z` tags created by semantic-release, key commits carry annotated tags for tracing and audits.
semantic-release only reads `v*` tags, so these never affect versioning.

| Prefix | Marks | Example |
| --- | --- | --- |
| `milestone/<name>` | A significant feature or migration | `milestone/cli`, `milestone/pnpm12-node20` |
| `audit/<yyyy-mm-dd>-<topic>` | A security fix or dependency audit, with findings in the tag message | `audit/2026-10-23-dependencies` |

```bash
git tag -l "milestone/*" "audit/*" -n9          # list with messages
git tag -a audit/2026-11-01-deps <sha> -m "…"   # create
git push origin audit/2026-11-01-deps           # push one tag per push (bulk tag pushes are rejected)
```
