---
sidebar_label: "Cherry picking"
sidebar_position: 3
---

# Cherry picking

Cherry picking copies a single commit from one branch onto another, without merging the whole branch.

## Why?

Sometimes you only want one change from another branch. For example, a bug fix that you need on `main` right now, or a fix that has to be backported to a release branch. Cherry picking lets you take just that commit.

## How?

1. Find the hash of the commit you want: `git log --oneline` on the branch that has it.
2. Switch to the branch you want to copy it to.
3. Run `git cherry-pick` followed by the hash.
4. If there are conflicts, fix them, stage the files with `git add`, and run `git cherry-pick --continue`. To give up, run `git cherry-pick --abort`.

## Example

```bash
# Find the commit
git log --oneline feature/search
# a1b2c3d Fix crash on empty query

# Copy it onto main
git switch main
git cherry-pick a1b2c3d

# Several commits in a row (first is excluded, so start one before it)
git cherry-pick a1b2c3d^..f4e5d6c

# Apply the changes without committing
git cherry-pick --no-commit a1b2c3d

# Add a "(cherry picked from commit ...)" line to the message
git cherry-pick -x a1b2c3d
```

:::tip[Notes]

- The copy is a new commit with a new hash, even though the change is the same.
- If you later merge the whole branch, Git usually handles the duplicate change fine, but it can cause conflicts.
- Use cherry picking for the occasional fix. If you find yourself doing it a lot, you probably want a merge or rebase instead.
- In Sourcetree, right-click a commit and choose **Cherry-pick**.
:::
