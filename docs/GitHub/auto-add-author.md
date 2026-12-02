---
sidebar_label: "Auto add author workflow"
sidebar_position: 5
---

# Auto add author workflow

A GitHub Actions workflow that automatically assigns the author of a pull request as its assignee.

## Why?

Assignees make it clear who owns a PR and let you filter with `assignee:@me`. Doing it by hand gets forgotten, so a workflow does it for you every time a PR is opened.

## How?

1. In the repository, create the folder `.github/workflows/`.
2. Add a file in it called `auto-assign-author.yml` with the workflow below.
3. Commit and push it to the default branch.
4. Open a new PR. The author should be assigned within a few seconds. You can follow the run under the **Actions** tab.

## Example

```yaml
name: Auto assign author

on:
  pull_request_target:
    types: [opened, reopened]

permissions:
  pull-requests: write

jobs:
  assign:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/github-script@v9
        with:
          script: |
            await github.rest.issues.addAssignees({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.issue.number,
              assignees: [context.payload.pull_request.user.login],
            });
```

:::tip[Notes]

- `pull_request_target` is used instead of `pull_request` so it also works for PRs from forks, which otherwise get a read-only token. This is safe here because the workflow never checks out or runs the PR's code. Keep it that way.
- The workflow file has to be on the default branch before it takes effect.
- Only people with write access to the repository can be assigned. GitHub silently ignores anyone else, so PRs from outside contributors won't get an assignee.
- The script only uses the built-in `github` and `context` objects, which keep working in `actions/github-script` v9. Self-hosted runners need v2.327.1 or newer, because v8 and later run on Node 24.
- Versions in this page were checked in December 2026.
:::
