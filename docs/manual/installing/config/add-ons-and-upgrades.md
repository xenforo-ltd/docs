---
title: Add-on and upgrade settings in config.php
description: Allow add-on uploads, turn off one-click upgrades or all add-on code, and choose the system user that command line tools run as.
type: reference
covers:
  - config:XF:enableaddonarchiveinstaller
  - config:XF:enableoneclickupgrade
  - config:XF:enablelisteners
  - config:XF:checkversion
  - config:XF:forcecliuser
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Add-ons and upgrades
sidebar_position: 10
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings control how [add-ons](../../concepts/board/add-ons.md) and upgrades are installed, and how XenForo's command line tools run. They go in `src/config.php`, a file on your server, so they work even when you can't reach the admin control panel. To change one, add a line for it, such as `$config['enableListeners'] = false;`. See [Edit config.php](./edit-config-php.md).

## Installing add-ons and upgrades

These two settings decide whether an administrator can change XenForo's files from the admin control panel.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableAddOnArchiveInstaller']` | `false` | `true` lets administrators with the **Manage add-ons** [admin permission](../../concepts/groups-and-permissions/administrators.md) install and upgrade add-ons by uploading a ZIP file. |
| `$config['enableOneClickUpgrade']` | `true` | `false` stops administrators from upgrading XenForo from the admin control panel, which is called a one-click upgrade. They see "One-click upgrades have been disabled. Please upgrade manually." |

Uploading add-ons is off by default because it needs your web server to have permission to change XenForo's files, which some hosts consider insecure. [Allow add-on installs from archives](../../running/system/add-ons/allow-add-on-archive-installs.md) covers everything it needs. The setting doesn't affect the [command line](../command-line/manage-add-ons.md), which can install from a ZIP file either way.

## Emergency and upgrade safeguards

The first setting gets you back into a board that an add-on has broken. The second protects your board while its files and database don't match.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableListeners']` | `true` | `false` turns off every add-on's code event listeners and class extensions: the code that changes how XenForo itself works. Changes that add-ons make to templates stay. |
| `$config['checkVersion']` | `true` | Closes the board, with "The site is currently being upgraded. Please check back later.", when XenForo's files are a different version from its database. [Background jobs](../../concepts/system/background-jobs.md) stop too. `false` turns the check off. |

Use `enableListeners` only for long enough to [disable the add-on that causes the problem](../../troubleshooting/add-ons/add-on-broke-the-board.md). While it's `false`, a warning appears on every page of the admin control panel. Add-ons stay installed and keep their data. Remove the line to turn them back on.

Leave `checkVersion` on. The files and database differ between uploading a new version and running the upgrade, and running the board then can cause errors. If the message won't go away, [finish the upgrade](../../troubleshooting/installing-and-upgrading/site-being-upgraded.md) rather than turning the check off.

## Command line user

XenForo's [command line tools](../command-line/use-the-command-line.md) create files. If you run them as a different system user from the one your website uses, your board may not be able to change those files later. This setting prevents that.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['forceCliUser']` | `''` | The name of the system user that `cmd.php` runs as, such as `'www-data'`. Empty means whichever user runs the command. |

Set it to the user PHP runs as for your website. After that:

- If you run a command as `root`, XenForo switches to that user first.
- If you run a command as anyone else, it stops with "Cannot switch to forceCliUser value.", followed by the user to use.

It needs PHP's POSIX extension, which isn't available on Windows. For the other messages it can cause, see [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md).

## Related

- [Disable all add-ons at once](../../running/system/add-ons/disable-all-add-ons.md)
- [An add-on archive won't install](../../troubleshooting/add-ons/archive-install-fails.md)
- [Upgrade XenForo with one click](../upgrade/upgrade-with-one-click.md)
- [The config.php file](./index.md): the other groups of settings
