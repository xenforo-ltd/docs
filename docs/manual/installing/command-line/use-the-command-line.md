---
title: Use the command line tools
description: Open a terminal on your server, run a XenForo command with cmd.php, and find other commands and their options.
type: how-to
covers:
  - acp-task:XF:use-cli
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo's command line tool is a file called `cmd.php` in your [board's](../../concepts/board/index.md) folder. You run it with PHP, the language XenForo is written in, from a terminal on the server. It's for administrators who can log in to the server that runs their board. For what it's useful for, see [The command line](./index.md).

## Before you start

- Get terminal access to your server, usually over SSH. If you use shared hosting, ask your host whether your plan includes it and how to connect.
- Find your board's folder on the server, such as `/var/www/example.com`. It's the folder that contains `cmd.php`.
- Find out which system user PHP runs as for your website. It's often `www-data` or your hosting account's own user. Your host can tell you.

Run commands as that user. If you run them as another one, such as `root`, they can create files that the website can't change later. To make XenForo enforce this, set `forceCliUser` in `config.php`: see [Add-on and upgrade settings in config.php](../config/add-ons-and-upgrades.md).

## Steps

1. Log in to the server and go to your board's folder:

   ```bash
   cd <board-folder>
   ```

2. Check that the tool runs:

   ```bash
   php cmd.php --version
   ```

   You should see XenForo's name and your version, such as `XenForo 2.3.15`. If you're logged in as a different user from your website's, put `sudo -u <user>` in front of this and every other command:

   ```bash
   sudo -u www-data php cmd.php --version
   ```

3. List the commands. Those for running a board start with `xf:` or `xf-rebuild:`.

   ```bash
   php cmd.php list
   ```

   To list one group, add its name, such as `php cmd.php list xf-rebuild`.

4. Before you use a command for the first time, read its help. This shows what it does and the options it accepts, without running it:

   ```bash
   php cmd.php xf:file-check --help
   ```

5. Run the command. This one checks XenForo's files and changes nothing:

   ```bash
   php cmd.php xf:file-check
   ```

Some commands ask a question first. Enter `y` for yes or `n` for no. If you press Enter without typing anything, a question that ends in `[y/N]` takes it as no, but one that ends in `(y/n)` or `[y/n]` takes it as **yes**.

:::warning
The `--no-interaction` option answers every question as if you had pressed Enter. With most commands, including the one that uninstalls add-ons, that means yes.
:::

## Check that it worked

The file check should say how many files it checked and that they "are present and correct". If it lists files instead, the tool is working, but [some files need attention](../../troubleshooting/installing-and-upgrading/file-health-check-problems.md).

If a command stops with a message about `forceCliUser`, see [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md). If it says a newer version of PHP is required, the terminal uses a different version of PHP from your website. Ask your host for the command that runs the right one, then use it in place of `php`.

## Related

- [Command line commands](../../reference/commands/index.md): every command for administrators, with its options
- [Manage add-ons from the command line](./manage-add-ons.md)
- [Set up a server cron job to run jobs](../server/set-up-cron-job.md)
- [Add a CLI command](../../../devs/guides/jobs-and-commands/add-a-cli-command.md): for add-on developers
