---
sidebar_label: "Merge types"
sidebar_position: 2
---

# Merge types

There are a few ways to bring one branch into another. Which one you pick decides what the history looks like afterwards.

## Why?

The merge type affects how readable your history is, how easy it is to revert a change, and whether you keep the individual commits from a branch. It's worth agreeing on one as a team.

## How?

GitHub offers three options on the merge button:

- **Create a merge commit**: keeps every commit from the branch and adds one extra merge commit. Full history, but it can get noisy.
- **Squash and merge**: combines all commits in the PR into one commit on the target branch. Clean history and easy to revert, but the individual commits are lost.
- **Rebase and merge**: replays the branch's commits on top of the target branch without a merge commit. Linear history, but the commits get new hashes.

There is also a fourth case in plain Git. If the target branch hasn't moved since you branched off, Git does a **fast-forward**: it simply moves the branch pointer forward and creates no merge commit. Use `--no-ff` to force a merge commit anyway.

## Example

```bash
# Regular merge (fast-forwards if possible)
git switch main
git merge feature/login

# Always create a merge commit
git merge --no-ff feature/login

# Squash all commits into one staged change, then commit it yourself
git merge --squash feature/login
git commit -m "Add login"

# Rebase the branch onto main first, then fast-forward
git switch feature/login
git rebase main
git switch main
git merge feature/login
```

:::tip[Notes]

- Squash is a good default for small PRs where the individual commits don't matter.
- Rebase before you share a branch, not after. Rebasing rewrites commits, which causes trouble for anyone else using the branch.
- If your protected branch requires linear history, the merge commit option is turned off in GitHub.
- Repository settings can turn individual merge options on or off, so you may not see all three on the merge button.
:::
