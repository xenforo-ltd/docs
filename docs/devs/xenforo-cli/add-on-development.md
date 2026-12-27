---
title: Develop add-ons with the XenForo CLI
description: Step through code with Xdebug, try a change on a separate copy of your board, and build a release with the xf tool.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A board that you create with the [XenForo CLI](./index.md) is ready for [add-on](../../manual/concepts/board/add-ons.md) development, because [development mode](../concepts/add-ons/development-mode.md) is already on. This page is for add-on developers, and covers what the tool adds: a debugger, separate copies of a board for each change, and its own release builder.

For everything else, follow the [guides](../guides/index.md) with two differences. Where a guide says `php cmd.php`, type `xf`. Where it says to edit `src/config.php`, edit `src/config.override.php`.

## Before you start

- [Create an environment](./environments.md#create-an-environment), and start it with `xf up`.
- [Create an add-on](../guides/add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use worktrees, have the whole XenForo folder in a [Git](https://git-scm.com/) or [Jujutsu](https://jj-vcs.github.io/jj/) repository, not only your add-on. Keep the repository private, because it holds XenForo's code. Commit the container files, such as `compose.yaml`, but have Git ignore `.env`, `.xf.json` and the contents of `data` and `internal_data`: they hold passwords, your license key and the board's data.

## Steps

### Step through code with Xdebug {#debug-with-xdebug}

[Xdebug](https://xdebug.org/docs/step_debug) pauses PHP at a line you choose, so that you can look at each variable. It's installed but off, because it slows PHP down.

1. In the environment's `.env` file, add this line:

   ```ini
   XDEBUG_MODE=debug
   ```

2. Apply the change:

   ```bash
   xf reboot
   ```

3. Set your editor to listen for Xdebug on port 9003, and to match the folder `/var/www/html` in the container with the environment's folder on your computer. In Visual Studio Code with the PHP Debug extension, open the environment's folder and put this in `.vscode/launch.json`:

   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "name": "Listen for Xdebug",
         "type": "php",
         "request": "launch",
         "port": 9003,
         "pathMappings": {
           "/var/www/html": "${workspaceFolder}"
         }
       }
     ]
   }
   ```

4. On Linux with Docker Engine, let the container find your computer. Add this to `compose.override.yaml` in the environment's folder, creating the file if it doesn't exist, then run `xf reboot`:

   ```yaml
   services:
     xf:
       extra_hosts:
         - "host.docker.internal:host-gateway"
   ```

5. Set a breakpoint in your editor, and start listening.

6. Run the code:
   - **For a page**, add `?XDEBUG_SESSION=1` to its address, or use an Xdebug browser extension.
   - **For one of XenForo's commands**, type `xf debug` in place of `xf`, as in `xf debug xf-dev:import`.
   - **For a PHP script**, type `xf php-debug` in place of `xf php`.

### Try a change on a copy {#work-on-a-change-separately}

A worktree is a second checkout of your repository, in its own folder and on its own branch. The tool gives it its own containers and database too, so you can try a schema change without risk to your main board.

1. In your main environment's folder, create a worktree with the name of a new branch:

   ```bash
   xf worktree create fix/thread-counter
   ```

   The new folder is beside your main one and named after the last part of the branch, such as `my-board.worktrees/thread-counter`. The tool starts its containers, prints its address, and copies your main board into it.

2. Go to the folder:

   ```bash
   cd "$(xf worktree path fix/thread-counter)"
   ```

The copy has the main board's database, `data` and `internal_data`, so your usual login works. It starts from your last commit, without uncommitted changes or files that Git doesn't track, such as a `src/config.override.php` you haven't committed. It also gets a standard `.env` file, so set `PHP_VERSION` and any other settings again.

These options change what `create` does:

| Option | What it does |
| --- | --- |
| `--fresh` | Installs an empty board instead of copying yours. The tool prints the login. |
| `--base <branch>` | Starts from another branch or commit. |

These commands manage worktrees:

| Command | What it does |
| --- | --- |
| `xf worktree list` | Lists this repository's worktrees |
| `xf worktree list-all` | Lists the worktrees of every repository |
| `xf worktree adopt <folder>` | Adds a worktree that you made with Git or Jujutsu to the list |
| `xf worktree prune` | Clears worktrees that no longer exist from the list |
| `xf worktree remove <branch>` | Deletes a worktree: see [Undo the change](#undo-the-change) |

### Build a release {#build-add-on-releases}

`xf build` makes the same kind of ZIP file as [`xf-addon:build-release`](../guides/add-ons/build-a-release.md), and reads the same `build.json` file. It minifies JavaScript on your own computer, not with XenForo's online service, and it stops if something fails. You can use either, but some `build.json` files need changes for `xf build`.

1. Check that each folder with files in your add-on's [development output](../concepts/add-ons/development-output.md) has a `_metadata.jsonl` file. An add-on from before XenForo 2.3.14 has `_metadata.json` instead. Convert it:

   ```bash
   xf xf-dev:metadata-migrate --addon=Demo/Example
   ```

   If `addon.json` sets `legacy_metadata`, the add-on has to keep the old format, so use `xf-addon:build-release`.

2. Check `build.json`, if you have one, against [the differences below](#build-json-differences).

3. If your add-on has a `composer.json` file, expect the build to run `composer install --no-dev`. This removes development packages from your own `vendor` folder. To leave the folder as it is, add `--skip-composer` in the next step.

4. Build the add-on:

   ```bash
   xf build Demo/Example
   ```

   Always give the add-on ID, or run the command inside the add-on's folder. Anywhere else, `xf build` tries to build XenForo itself.

The ZIP file is in the add-on's `_releases` folder. Its data comes from the `_output` folder, not the database.

#### What `build.json` needs for `xf build` {#build-json-differences}

| Key | `xf-addon:build-release` | `xf build` |
| --- | --- | --- |
| `additional_files`, `minify`, `rollup` | Looks for `additional_files` in the add-on's `_files` folder, then in the board's root directory | Looks in `_files`, then in the add-on's folder. Move files such as `js/demo/example` from the root directory to `_files/js/demo/example`. |
| `minify` and `rollup` | Minifies first, so `rollup` can list `.min.js` files | Joins files first. List the original files in `rollup`, and the joined file in `minify`. |
| `exec` | Runs each command in a shell, on a copy of the files in `_build/upload` | Runs each command without a shell, so `>` and `&&` don't work, and there's no `_build` folder. Commands run on your computer unless they start with `@php`, `@composer` or `@xf`. |

A missing additional file or a failed command stops `xf build`. The other builder carries on.

### Rebuild JavaScript as you work

1. To minify and join the files in `build.json` each time you save one, run:

   ```bash
   xf build js Demo/Example --watch
   ```

2. Press Ctrl+C to stop.

You need this only to test the minified files. With development mode on, the environment loads the [original files](../guides/javascript/add-javascript.md).

## Check that it worked

- **Xdebug**: your editor stops at the breakpoint.
- **A worktree**: `xf worktree list` shows it, and its board opens at its own address.
- **A release**: open the ZIP file. Your add-on is in `upload/src/addons/Demo/Example`, and any additional files are in their own folders under `upload`. Then [install it](../../manual/running/system/add-ons/install-an-add-on.md) on a test board with development mode off.

## Undo the change

- **Xdebug**: set `XDEBUG_MODE=off` in `.env`, and run `xf reboot`.
- **A release**: delete the ZIP file from `_releases`.

To delete a worktree:

1. Commit and push any work you want to keep.

   :::danger
   The next command permanently deletes the worktree's folder and its database. It deletes the branch too, unless Git finds that it isn't merged.
   :::

2. In your main environment's folder, remove the worktree:

   ```bash
   xf worktree remove fix/thread-counter
   ```

The tool refuses if there are uncommitted changes, or commits that aren't on the repository's remote. `--force` skips this check, and loses them. The tool never checks files that Git ignores, and it doesn't look for commits you haven't pushed if the repository has no remote.

If Git says that the folder contains modified or untracked files, the database is already gone, but the folder is still there. Copy out anything you need, then run the command again with `--force`. That deletes the branch even if it isn't merged, so if the repository has no remote, merge the branch first.

## Related

- [Debug an add-on](../guides/development-tools/debug-an-add-on.md): error pages, logs and variable dumps
- [Build an add-on release](../guides/add-ons/build-a-release.md): version numbers, `build.json` and what goes in the ZIP file
- [Create and manage environments](./environments.md)
- [The XenForo CLI isn't working](./troubleshooting.md)
