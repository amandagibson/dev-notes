---
sidebar_label: "Prettier check workflow"
sidebar_position: 6
---

# Prettier check workflow

A GitHub Actions workflow that runs Prettier on every pull request and fails the check if any file isn't formatted.

## Why?

Prettier on your own machine only helps if everyone has it set up. A check on the PR catches unformatted code before it gets merged, so formatting never comes up in a review and the main branch stays consistent. If you make the check required, it can't be skipped by accident. Prettier's own docs recommend running a check like this in CI.

## How?

1. Install Prettier in the project with an exact version: `npm install --save-dev --save-exact prettier`. Commit `package.json` and the lock file.
2. Add a Prettier config (for example `.prettierrc`) so CI and your editor use the same rules.
3. Add a `.prettierignore` file for anything that shouldn't be checked, like `node_modules`, `build` or generated files.
4. Create `.github/workflows/prettier.yml` with the workflow below.
5. Commit and push it, then open a PR. The run shows up under the **Checks** tab of the PR and under the **Actions** tab of the repository.
6. Optional: make it required. Go to Settings, then Branches, and edit (or add) the classic branch protection rule for `main`. Tick **Require status checks to pass before merging** and select **prettier**. The check only shows up in the list after it has run at least once.

## Example

```yaml
name: Prettier

on:
  pull_request:

jobs:
  prettier:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: lts/*

      - run: npm ci

      - run: npx prettier . --check
```

If the check fails, it lists the files that need formatting. Fix them locally and push again:

```bash
npx prettier . --write
```

### No package.json?

For a small project without `package.json`, skip `npm ci` and run a pinned version with `npx` instead. Replace `X.Y.Z` with the Prettier version you use locally (`npx prettier --version`):

```yaml
      - run: npx --yes prettier@X.Y.Z . --check
```

:::tip[Notes]

- A plain `pull_request` trigger already runs when a PR is opened, reopened, and whenever new commits are pushed to it, so you don't need to list the event types.
- To also check commits pushed straight to `main`, add `push:` with `branches: [main]` next to `pull_request:`.
- Use an exact Prettier version, not a range. Different versions can format a few things differently, and an exact version in `package.json` plus the lock file keeps your editor, your machine and CI in sync.
- `lts/*` always picks the current long-term-support Node.js version, so you don't have to bump it when old versions reach end of life.
- The check only reads files. It never changes them.
- On GitHub-hosted runners the actions just work. Self-hosted runners must be kept up to date, because the current versions of these actions run on Node 24. Runner v2.329.0 or newer is a safe minimum.
- Versions in this page were checked in December 2026 (`actions/checkout` v7, `actions/setup-node` v7, Prettier 3.9). GitHub's own actions get new major versions often, so check their releases pages when you copy this.
:::

## Keeping action versions up to date

Dependabot can open a PR whenever an action has a new version. Add this as `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```
