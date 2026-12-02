---
sidebar_label: "Tips and tricks"
sidebar_position: 4
---

# Tips and tricks

## Sourcetree

Small things that save time in Sourcetree. Menu names can differ slightly between versions.

### Stage only part of a file

In the **File Status** view, select a file and look at the diff below. You can stage or discard single hunks, or select individual lines and stage only those. This is great for splitting unrelated changes into separate commits.

### Fix the last commit

When you commit, tick **Amend latest commit** (under Commit options). It adds your new changes to the previous commit and lets you edit its message. Only do this before you push.

### Stash unfinished work

Need to switch branches but aren't ready to commit? Use **Stash** in the toolbar. Your changes are saved away and show up in the sidebar under **Stashes**, where you can apply them again later.

### Undo things from the history

Right-click a commit in the log to find the most useful actions:

- **Reverse commit** creates a new commit that undoes it. Safe on shared branches.
- **Reset current branch to this commit** moves the branch back. Be careful with the hard option, because it throws away changes.
- **Cherry-pick** copies the commit to your current branch.

### Make changes easier to see

Use the **Pull** and **Fetch** buttons often so your view of the remote is current. Tick **Show remote branches** in the sidebar to see what teammates are working on.

:::tip[Notes]

Everything Sourcetree does is plain Git underneath. If a button behaves unexpectedly, open **Terminal** from the toolbar and run `git status` to see what state the repository is really in.
:::
