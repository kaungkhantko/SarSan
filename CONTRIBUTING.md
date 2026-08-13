# Contributing to SarSan

Thanks for helping. This page covers the baseline expectations for every
contribution. See `MISSION.md` for what SarSan is and `docs/adr/` for the
architectural decisions that shape it.

## Prerequisites

- Node.js >= 22 (LTS).
- pnpm 9 (`packageManager` is pinned in `package.json`).

```sh
pnpm install
```

## Development

One authoritative command runs every local gate:

```sh
pnpm verify
```

It runs, in order: formatting check, lint, typecheck, tests, and the production
build. CI runs the same command plus security checks (CodeQL, Gitleaks,
dependency audit), so passing locally is the norm, not the exception.

## Committing

SarSan enforces **Conventional Commits**; the `commit-msg` hook validates every
commit message.

Format: `<type>(<scope>): <imperative summary>`

Allowed types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `build`,
`ci`, `perf`, `revert`.

Examples:

- `feat(core): add confidence-aware detect()`
- `fix(dom): re-walk tree before applying runs`
- `docs: explain the fixInPlace safety policy`

Hooks:

- `pre-commit` — formats and lints staged files only (via lint-staged).
- `commit-msg` — validates the message with commitlint.
- `pre-push` — runs the full `pnpm verify`.

**Do not bypass hooks.** If a hook blocks you, fix the underlying issue —
never `--no-verify`. CI repeats these checks, so bypassing only delays failure.

### Branch naming

Use descriptive, conventional-style branches:

- `feat/<short-description>`
- `fix/<short-description>`
- `chore/<short-description>`
- `docs/<short-description>`
- `ci/<short-description>`

When an issue exists, prefer `feat/<issue-number>-<short-description>`.

## Pull requests

- Open against `main`.
- Fill in the PR template: summary, changes, testing, security notes.
- CI must pass: quality gates (Node 22 and 24), CodeQL, Gitleaks, dependency
  audit, and dependency review.
- Link the issues the PR closes (`Closes #NN`).

## Documentation

- Public documentation lives in `README.md`, `MISSION.md`, `CONTRIBUTING.md`,
  `SECURITY.md`, and `docs/adr/` — all committed.
- Internal research and planning (`.docs/`, `.opencode/`) is **never**
  committed; it is reference material only.
- Behavioral or architectural changes should update or add an ADR
  (`docs/adr/NNNN-slug.md`) as part of the change.

## Releases

Releases are manual and deliberate (no CD). The publisher: bumps the version,
runs `pnpm verify`, builds, verifies the package contents
(`pnpm pack --dry-run`), and publishes with provenance. Security fixes follow
the same path on the latest branch.
