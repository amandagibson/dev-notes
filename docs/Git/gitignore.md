---
sidebar_label: ".gitignore"
sidebar_position: 1
---

# .gitignore file

A `.gitignore` file lists files and folders that Git should not track.

## Why?

Some files should never end up in your repository: dependencies (`node_modules`), build output, secrets like `.env` files, and system files like `.DS_Store`. Ignoring them keeps the repo small and clean, and stops you from accidentally publishing passwords or API keys.

## How?

1. Create a file called `.gitignore` in the project root.
2. Add one pattern per line.
3. Commit the file so the whole team shares the same rules.

Pattern basics:

- `name.txt` ignores that file anywhere in the project
- `folder/` ignores a whole folder
- `*.log` ignores every file ending in `.log`
- `!keep.log` makes an exception to an earlier rule
- `#` starts a comment

## Example

```gitignore
# Dependencies
node_modules/

# Build output
build/
dist/
.docusaurus/

# Secrets
.env
.env.local

# System files
.DS_Store
```

:::tip[Notes]

- `.gitignore` only affects files Git isn't tracking yet. If you already committed a file, stop tracking it with `git rm --cached filename` (add `-r` for a folder), then commit.
- If you committed a secret, ignoring it afterwards is not enough. Change the secret, because it is still in the history.
- To ignore files like `.DS_Store` in every project, use a global ignore file: `git config --global core.excludesFile ~/.gitignore_global`
- Check why a file is ignored with `git check-ignore -v filename`.
:::
