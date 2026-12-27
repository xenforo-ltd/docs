---
title: The XenForo CLI isn't working
description: Fix xf commands that stop with an error, a login that doesn't finish, a board that doesn't open, and builds that fail.
type: troubleshooting
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

An `xf` command stops with an error, or the [board](../../manual/concepts/board/index.md) it runs doesn't open. This page is for anyone who uses the [XenForo CLI](./index.md) on their own computer. Most problems come from a container app that isn't running, a command run in the wrong folder, or a login that has expired.

## Before you start

- Run `xf doctor`. It checks what the tool needs, and suggests a fix for each problem it finds.
- For more detail about an error, add `--verbose` before the command's name, as in `xf --verbose up`.

## Start the container app

This is the cause if the error includes "Docker does not appear to be running", "docker not running", "Docker is not installed or not in your PATH" or "docker compose not available". The tool says "Docker" whichever container app you use.

1. Open your container app, such as OrbStack, and wait until it's running. On Linux, start the Docker service. If Docker commands work there only with `sudo`, [let your account run them](https://docs.docker.com/engine/install/linux-postinstall/).
2. If the error is about Compose on Linux, install the [Compose plugin](https://docs.docker.com/compose/install/linux/).
3. Run the command again.

`xf up` should start the board. To undo the fix, close the container app, which stops your boards too.

## Run the command in the right folder

This is the cause if the error includes "not in a XenForo directory", "no src/XF.php found" or "compose.yaml not found".

1. Go to the environment's folder, the one that has `cmd.php` in it.
2. Run the command again.
3. If the error says that `compose.yaml` wasn't found, the folder has XenForo's files but no environment. [Set one up](./environments.md#use-existing-files).

`xf ps` should list the environment's containers. To undo the fix, go back to the folder you were in.

## Log in again

This is the cause if the error includes "not authenticated" or "authentication expired", or if `xf auth login` didn't finish.

1. If the error mentions `XF_TOKEN`, that environment variable replaces your login. Give it a valid token, or unset it.
2. Run `xf auth login`.
3. Finish in the browser within five minutes, on the same computer. If no browser opens, open the link that the tool prints.

`xf auth status` should say "Authenticated". To undo the fix, run `xf auth logout`.

## Store the login in a file

This is the cause if the error includes "system keychain is unavailable", or `xf doctor` says "Unable to use credential storage". It's common on Linux without a desktop. The tool can't reach a credential store to keep your login in.

1. On a desktop, unlock your system's keyring, and try again.
2. If there's no keyring, [store the login in a file](./account-and-licenses.md#how-your-sign-in-is-stored).

`xf auth status` should show where the login is stored. To undo the fix, run `xf auth logout`, then unset `XF_AUTH_STORAGE`.

## Check your license

This is the cause if the error is "no licenses with download access found", or the version you want isn't in the list.

1. Run `xf licenses`, and look at the **STATUS**, **EXPIRES** and **DOWNLOAD** columns.
2. If the license you expect isn't there, run `xf auth status` to check that you're logged in to the right account.
3. If the license has expired, [renew it](../../manual/account/licenses/renew-support-and-updates.md). If it's active but can't download, check that its [site URL is set](../../manual/account/licenses/set-license-site-details.md).

`xf init` should then offer the license. A renewal can't be undone.

## Find the board's address

This is the cause if the address worked before but no longer opens. Without OrbStack, the port number can change when the environment restarts.

1. In the environment's folder, run `xf up`. It starts the environment if it's stopped, and prints the address.
2. If the board opens but its links go to the old address, change **Board URL** in **Setup > Options > Basic options**.

The board should open, and its links should work. To undo the fix, set **Board URL** back.

## Read the board's error

This is the cause to look for if the address is right, but the page is blank or shows a server error.

1. Run `xf ps`. If a container isn't `running`, run `xf reboot`.
2. Run `xf logs`, and look for the last error.
3. If the error is about the version of PHP, [change `PHP_VERSION`](./environments.md#change-environment-settings) to one that your XenForo version and add-ons support.
4. If the error names an add-on, see [An add-on has broken the board](../../manual/troubleshooting/add-ons/add-on-broke-the-board.md).

The board should open. To undo the fix, put the old value back in `.env`, and run `xf update`.

## Update the environment's files

This is the cause if you've updated the tool and an environment doesn't behave as these pages say. Each environment keeps the container files it was created with.

1. [Update the environment's container files](./environments.md#update-an-environment).
2. Compare your `.env` with `.env.default`, if the tool created one, and add any settings you need.

The board should open, and `xf ps` should show every container as `running`. The fix can't be undone, unless you have the old files in version control.

## Put the tool's options first

This is the cause if an option such as `--verbose` has no effect, or if the error is "Global flags cannot precede a XenForo command".

1. For `php`, `php-debug`, `composer`, `compose`, `exec` and `db shell`, put the tool's options before the command's name: `xf --verbose php -v`.
2. For one of XenForo's commands, use `xf debug`, which accepts them: `xf --verbose debug xf-dev:import`.

The command should run with the option. There's nothing to undo.

## Open the database in the shell

This is the cause if `xf db` says "this command requires OrbStack" or "opening a database client is currently supported on macOS only".

1. Use `xf db shell`, which works with every container app.
2. If it says "the database is not running", run `xf up` first.

You should see the MariaDB prompt. To undo the fix, type `exit`.

## Prepare the add-on for a build

This is the cause if `xf build` stops with "stale metadata", or can't find `_metadata.jsonl`. The builder reads your add-on's [development output](../concepts/add-ons/development-output.md), and the files there don't match XenForo's record of them.

1. If `_metadata.jsonl` is missing, [convert the add-on's metadata](./add-on-development.md#build-add-on-releases).

2. If the error is "stale metadata", you changed files that XenForo hasn't read. [Import them](../guides/development-tools/import-and-export-development-output.md), after reading its warning about lost data.

3. Update XenForo's record of the files:

   ```bash
   xf xf-dev:rebuild-metadata
   ```

4. Run the build again.

The build should finish and print where the ZIP file is. To undo the fix, restore the add-on's `_output` folder from version control, and import it.

## If none of these fixed it

Ask in the [XenForo development discussions forum](https://xenforo.com/community/forums/xenforo-development-discussions.34/). If you've found a bug in the tool, report it in its [GitHub issues](https://github.com/xenforo-ltd/cli/issues).

Include the exact command, its full output, and the output of `xf version --json`. Remove any tokens, passwords, license keys and private data first.

## Related

- [Install and update the XenForo CLI](./install.md)
- [Create and manage environments](./environments.md)
- [Log in and download XenForo](./account-and-licenses.md)
