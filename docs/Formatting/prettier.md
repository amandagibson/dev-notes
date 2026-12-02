---
sidebar_label: "Prettier"
sidebar_position: 1
---

# Prettier formatter on VS Code

Prettier is an opinionated code formatter. It rewrites your code into one consistent style (indentation, quotes, line length, semicolons) so you never have to argue about formatting or do it by hand.

## Why?

Consistent formatting makes code easier to read and keeps diffs small, because a PR only shows real changes and not someone's different spacing. On a team, it removes style debates from code review entirely.

## How?

1. In VS Code, open Extensions and install **Prettier - Code formatter** (`esbenp.prettier-vscode`).
2. Open Settings and search for "Default Formatter". Set it to **Prettier - Code formatter**.
3. Search for "Format On Save" and tick it.
4. Install Prettier in the project so everyone uses the same version: `npm install --save-dev --save-exact prettier`
5. Add a `.prettierrc` file in the project root with your preferences (an empty `{}` is fine to use the defaults).
6. Optional: add a `.prettierignore` file for things that shouldn't be formatted, like `node_modules` or `build`.

## Example

`.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "printWidth": 80
}
```

Format every file from the terminal:

```bash
npx prettier --write .
```

:::tip[Notes]

- Commit the `.prettierrc` so the whole team shares the same rules.
- Prettier also reads your `.editorconfig` file by default, but `.prettierrc` wins if both set the same option.
- If nothing happens on save, check that the project doesn't override the default formatter in `.vscode/settings.json`.
:::
