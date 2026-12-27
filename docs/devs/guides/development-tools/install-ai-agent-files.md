---
title: Install AI agent convention files
description: Write `AGENTS.md` and agent skills describing XenForo conventions into a development install with `xf-dev:install-ai-agents`.
type: how-to
covers:
  - extension-point:XF:ai-agents
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

An AI coding agent, such as Claude Code, writes better add-on code when it knows XenForo's conventions. This command writes instructions for it into your development board: an `AGENTS.md` file and a set of skills, which are instructions an agent loads for one kind of task. It's for [add-on](../../../manual/concepts/board/add-ons.md) developers who use an agent.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- Plan to open your agent in the board's root directory, where `cmd.php` is. The files go there, not in your add-on's folder.

## Steps

Run the commands in the board's root directory.

### Write the files

1. See what would be written, without changing anything:

   ```bash
   php cmd.php xf-dev:install-ai-agents --dry-run
   ```

2. Write the files:

   ```bash
   php cmd.php xf-dev:install-ai-agents
   ```

3. Add this line to your `CLAUDE.md` file, if the output warns that it found one. Otherwise Claude Code reads that file instead of `AGENTS.md`:

   ```text
   @AGENTS.md
   ```

It writes:

| Path | What it is |
| --- | --- |
| `AGENTS.md` | The main instructions: which code is XenForo's, how to use its classes, and how to change templates, phrases and other add-on data safely |
| `.agents/skills/` | One folder for each skill. Their names start with `xf-`, such as `xf-addon-dev` and `xf-template-phrase` |
| `.claude/skills/` | Links to the same skills, for Claude Code |
| `.agents/xf-ai-agents.json` | A record of what was written, so a later run can tell which files you edited |

If your system can't create links, the command copies the skills instead. To choose copies yourself, add `--no-symlinks`. If a skill's file or link is already there and differs, the command keeps yours and says so.

### Add your own instructions

- **In `AGENTS.md`**, write outside the two `xf:ai-agents` markers. The command replaces only what's between them.
- **As a skill**, create a folder in `.agents/skills/` with a name of your own. Don't edit XenForo's skills: an edited file no longer gets updates.

If you already had an `AGENTS.md`, the command leaves it alone. To let it add XenForo's section, put these two lines in the file where you want the section, then run the command again:

```text
<!-- xf:ai-agents:start -->
<!-- xf:ai-agents:end -->
```

### Update the files

Run the command again after you upgrade XenForo. It updates the files you haven't edited, removes skills that XenForo no longer has, and lists any it kept because they're different.

:::danger
`--force` overwrites your edits to XenForo's skills, and replaces the whole of an `AGENTS.md` that has no markers. Commit them to version control first.
:::

To replace the files it kept too, run the command with `--force`.

To check whether the files are up to date without changing them, for example in an automated check, use `--check`. It fails if they aren't:

```bash
php cmd.php xf-dev:install-ai-agents --check
```

Updating the skills without `--force`, and `--check`, need XenForo 2.3.15 or later. If you installed the skills with an earlier version, there's no record of them, so use `--force` the first time.

## Check that it worked

Run the command again. It should say "Nothing needed to change." Then start a new session with your agent in the board's root directory, and ask which XenForo skills it has.

## Undo the change

Delete the section between the markers in `AGENTS.md`, or the whole file if you added nothing. Then delete the `xf-` folders and links in `.agents/skills/` and `.claude/skills/`, and `.agents/xf-ai-agents.json`.

## Related

- [Generate code with xf-make](./generate-code-with-xf-make.md): the commands the skills tell agents to use
- [Import and export development output](./import-and-export-development-output.md)
- [Other xf-dev commands](../../reference/commands/xf-dev/other.md)
