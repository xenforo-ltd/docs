---
title: Command line tools refuse to run
description: Fix forceCliUser errors from cmd.php, and files that your website can't change because a command ran as the wrong user.
type: troubleshooting
covers:
  - troubleshooting:XF:cli-user-error
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You run one of XenForo's [command line tools](../../installing/command-line/use-the-command-line.md), and it stops with a message about `forceCliUser`. Or the command works, but your board can't change some of its files afterward. Both come from the system user that ran the command: the account on the server, not a XenForo account. Commands should run as the user that PHP runs as for your website. The person who manages the server can fix this.

## Before you start

You need command line access to the server. Ask your host which system user PHP runs as for your website. It's often `www-data`, which the examples here use, or your hosting account's own user.

After each fix, go to your board's folder and run this. It should print XenForo's version, with no error.

```bash
sudo -u www-data php cmd.php --version
```

If you don't use `sudo`, such as on Windows, run `php cmd.php --version`.

## Run the command as the right user

This is the cause of "Cannot switch to forceCliUser value. Run commands as `<user>` or root." The `forceCliUser` setting in `config.php` names the user that commands must run as, and you're logged in as neither that user nor `root`.

1. Put `sudo -u` and the user named in the message in front of the command:

   ```bash
   sudo -u www-data php cmd.php xf:run-jobs
   ```

If your account can't use `sudo`, ask your host how to run commands as that user. For a [server cron job](../../installing/server/set-up-cron-job.md), add it to that user's cron table, not your own.

## Correct the user name in config.php

This is the cause of "The forceCliUser set in your config.php file does not exist." The name is misspelled, or your board has moved to a server where the user has a different name.

1. [Open `src/config.php`](../../installing/config/edit-config-php.md) and find the line that starts `$config['forceCliUser']`.

2. Change the value to the user PHP runs as on this server, then save the file:

   ```php
   $config['forceCliUser'] = 'www-data';
   ```

## Turn on PHP's POSIX functions

This is the cause of "POSIX functions are not available. Cannot use forceCliUser." XenForo needs these functions to check which user is running the command. They don't exist on Windows, and some servers leave them out of the PHP that runs commands.

1. Ask your host to add PHP's POSIX extension for the command line.
2. If they can't, or the server runs Windows, remove the `$config['forceCliUser']` line from `src/config.php`. XenForo then no longer checks the user, so take care to run commands as the right one.

To undo the second step, add the line again.

## Let XenForo switch from root

This is the cause of "Could not switch to the forceCliUser account `<user>`." You ran the command as `root`, and the server didn't let XenForo change to the other user.

1. Run the command as that user yourself, with `sudo -u` as [above](#run-the-command-as-the-right-user).

## Fix files that a command created

If your board shows errors after you ran a command as `root` or another user, some files may belong to that user. In the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md), these errors typically include "Permission denied" and a file's path.

1. Give the files back to PHP's user, as in [A directory isn't writable](./directory-not-writable.md). The files are usually in `internal_data` or `data`. If the errors name another folder, do the same for that one.
2. To stop it from happening again, add the `forceCliUser` line shown [above](#correct-the-user-name-in-configphp) to `src/config.php`.

The board should work, with no new errors in the log.

## If none of these fixed it

Two other messages aren't about the user:

- **"This command belongs to an inactive add-on"**, followed by its ID: the [add-on](../../concepts/board/add-ons.md) it names is turned off or not installed. [Enable it](../../running/system/add-ons/enable-or-disable-an-add-on.md) or [install it](../../running/system/add-ons/install-an-add-on.md), then run the command again.
- **"PHP 7.2.0 or newer is required."** The command line uses an older PHP than your website. Ask your host for the command that runs the right version, and use it in place of `php`.

For anything else, copy the whole message and the command you ran, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Use the command line tools](../../installing/command-line/use-the-command-line.md)
- [Add-on and upgrade settings in config.php](../../installing/config/add-ons-and-upgrades.md): how `forceCliUser` works
- [Scheduled jobs aren't running](./jobs-not-running.md)
