---
sidebar_label: "CODEOWNERS"
sidebar_position: 3
---

# CODEOWNERS for teams and orgs

A `CODEOWNERS` file maps files and folders in a repository to the people or teams responsible for them.

## Why?

When someone opens a PR, GitHub automatically requests a review from the owners of the files that changed. Nobody has to remember who to ask, and the right people always see changes to the parts of the code they care about. Combined with protected branches, you can make their approval required.

## How?

1. Create a file named `CODEOWNERS` in one of these places: `.github/`, the repository root, or `docs/`. `.github/` is the most common, and GitHub looks there first, then the root, then `docs/`, and uses the first file it finds.
2. Add one rule per line: a file pattern, followed by one or more owners.
3. Owners are GitHub usernames (`@username`), teams (`@org/team-name`), or emails.
4. Commit it to the branch your PRs target (usually the default branch). GitHub reads the file from the PR's base branch.
5. Optional: in the branch protection rule, tick **Require review from Code Owners** to make their approval mandatory.

## Example

```text
# Default owners for everything
*                 @org/maintainers

# Frontend
/src/components/  @org/frontend-team

# Docs
*.md              @jane-doe

# Workflows need extra care
/.github/         @org/maintainers
```

:::tip[Notes]

- The last matching pattern wins, so put general rules first and specific ones after.
- Paths are case sensitive, even if your computer's file system isn't (like macOS).
- Owners need write access to the repository, otherwise they are ignored. Teams need explicit write access, even if all their members already have it.
- Only organization teams can be code owners, so teams only work for repositories owned by an organization.
- To give one pattern several owners, put them all on the same line.
- Code owners aren't requested on draft PRs until the PR is marked ready for review.
- GitHub shows syntax errors in the file when you view it in the web UI, and skips lines with invalid syntax.
:::
