# claude-statusline

My Claude Code statusline, ported between machines. It uses
[ccstatusline](https://github.com/sirmalloc/ccstatusline) rendered via `npx`.

## What's in here

| File | Purpose |
|------|---------|
| `ccstatusline-settings.json` | The actual layout — 5 lines of widgets, colors, flex mode, bold. Goes to `~/.config/ccstatusline/settings.json`. |
| `install.mjs` | Cross-platform installer. Merges the `statusLine` block into `~/.claude/settings.json` (keeping your other settings) and copies the layout into place. |

## The layout

1. model · context % · cached tokens · total tokens · session cost
2. block timer · session usage · weekly usage
3. git worktree · git changes · git root dir
4. free memory · session clock
5. current working dir

## Install (on the new machine)

Requires **Node.js** (also needed at runtime, since the statusline runs `npx -y ccstatusline@latest`).

```sh
git clone https://github.com/tantk/claude-statusline.git
cd claude-statusline
node install.mjs
```

Then restart Claude Code (or open a new session). The first render may pause briefly while `npx` downloads ccstatusline.

## What the installer does (and doesn't)

- **Does:** writes `~/.config/ccstatusline/settings.json` and adds a `statusLine` block to `~/.claude/settings.json`. Existing files are backed up to `*.bak` first.
- **Doesn't:** touch hooks, plugins, permissions, env, or any other Claude settings — only the `statusLine` key is added/overwritten.

## For a Claude Code agent on the other machine

> Clone this repo and run `node install.mjs` to set up my statusline, then tell me to restart the session. Don't modify any settings other than what the installer changes.
