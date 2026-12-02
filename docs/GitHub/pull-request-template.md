---
sidebar_label: "PR template"
sidebar_position: 4
---

# Pull Request templates

A pull request template is a Markdown file that GitHub pre-fills into the description box whenever someone opens a new PR.

## Why?

Without a template, PR descriptions tend to be empty or inconsistent. A template reminds contributors what reviewers need to know (what changed, why, and what it looks like), so reviews are faster and nobody has to ask the same questions on every PR. A checklist at the bottom also catches common mistakes, like working directly on `main`, before a reviewer has to point them out.

## How?

1. In the repository, create the folder `.github/` if it doesn't exist.
2. Create a file in it called `pull_request_template.md`.
3. Paste in the template from the example below and adjust it to your project.
4. Commit and push it to the default branch.
5. Open a new PR. The description box should now be pre-filled.

The file can also live in the repository root or in a `docs/` folder. `.github/` keeps the root tidy.

### Multiple templates

If you need different templates (for example one for bug fixes and one for features), put them in a folder called `.github/PULL_REQUEST_TEMPLATE/` instead, each as its own `.md` file. You then choose one by adding the `template` query parameter to the URL when you open the PR, like `?template=bugfix.md`.

## Example

```markdown
## 👋 Thanks for contributing!

<!-- Fill in the sections below. Don't worry about getting it perfect, reviewers are here to help. -->

## What changed?

<!-- A short summary of what you did. A few sentences or bullet points is fine. -->

## Why?

<!-- What problem does this solve, or what is it for? Link an issue if there is one, e.g. "Closes #12". -->

## Screenshots

<!-- Changed something visual? Drag and drop screenshots or a short video here. Delete this section if it doesn't apply. -->

## Before you submit

- [ ] I made my changes in a **separate branch**, not directly on `main`
- [ ] This PR targets the `main` branch of this repository
- [ ] My PR has a **clear title** that says what it does
- [ ] I filled in the description above (and added screenshots if the UI changed)

## 💡 Tips

- **Not finished yet?** Open a **Draft PR** (use the arrow next to "Create pull request"). It's a great way to ask for early feedback. When you're ready, click "Ready for review".
- **Keep it small.** Smaller PRs are quicker to review and easier to fix.
- **Stuck?** Leave a comment on this PR and ask. Everyone starts somewhere.
```

:::tip[Notes]

- The template has to be on the default branch before GitHub uses it.
- Text inside `<!-- -->` comments is hidden in the rendered PR, so it works as instructions that don't clutter the final description.
- Using `Closes #12` in the description automatically closes that issue when the PR is merged into the default branch. On PRs that target any other branch, the keyword is ignored.
:::
