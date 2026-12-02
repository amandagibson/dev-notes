---
sidebar_label: ".editorconfig"
sidebar_position: 2
---

# using an .editorconfig file

An `.editorconfig` file is a small config in the root of a project that tells every editor the basic formatting rules: indent style, indent size, line endings, and so on.

## Why?

Different people use different editors with different defaults. One person's tabs and another's spaces end up in the same file and make messy diffs. `.editorconfig` works across editors (VS Code, JetBrains, Vim and more), so the basics stay consistent no matter what everyone uses.

## How?

1. Create a file called `.editorconfig` in the project root.
2. Add `root = true` at the top so editors stop looking in parent folders.
3. Add sections with a file pattern in square brackets, followed by the rules for those files.
4. In VS Code, install the **EditorConfig for VS Code** extension (`EditorConfig.EditorConfig`). JetBrains IDEs support it out of the box, and many other editors have a plugin.
5. Commit the file so the whole team gets the same rules.

## Example

```ini
root = true

[*]
indent_style = space
indent_size = 2
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false
```

:::tip[Notes]

- `.editorconfig` covers the basics only. Use Prettier for everything beyond that, like quotes and line length.
- Trailing whitespace is turned off for Markdown because two trailing spaces can mean a line break there.
:::
