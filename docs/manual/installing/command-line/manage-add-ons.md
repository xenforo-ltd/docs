---
title: Manage add-ons from the command line
description: List, install, upgrade, disable, enable, rebuild and uninstall add-ons from a terminal with cmd.php.
type: how-to
covers:
  - acp-task:XF:manage-addons-cli
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You can manage [add-ons](../../concepts/board/add-ons.md), the packages that extend XenForo, from a terminal instead of the admin control panel. This helps when an add-on has broken the control panel, or takes too long to install in a browser. It's for administrators with command line access to their server.

## Before you start

- [Back up your board](../back-up-and-move/back-up.md) before you install, upgrade or uninstall an add-on.
- Know how to [use the command line tools](./use-the-command-line.md). Run each command below in your board's folder.
- For an install or upgrade, get the add-on's ZIP file and copy it to the server.

## Steps

Most commands need the add-on's ID, such as `XFMG` for XenForo Media Gallery. To see the ID, version and state of each installed add-on, run:

```bash
php cmd.php xf:addon-list
```

Each of the other commands asks you to confirm. Enter `y` to continue. Installs, upgrades and rebuilds first check the add-on's requirements and files. If the check finds errors, the command stops. If it finds only warnings, you can choose to go on.

### Install an add-on

```bash
php cmd.php xf:addon-install <path-to-zip>
```

XenForo copies the files into place, then installs the add-on. The system user you run the command as must be able to write to XenForo's folders. You don't need to [allow add-on installs from archives](../../running/system/add-ons/allow-add-on-archive-installs.md) first: that setting applies only to the admin control panel. If you've already uploaded the add-on's files, use its ID instead of the path.

### Upgrade an add-on

```bash
php cmd.php xf:addon-upgrade <path-to-zip>
```

Here too, use the ID if you've already uploaded the new files. "This add-on cannot be upgraded." usually means that the files on the server aren't newer than the installed version.

### Disable or enable an add-on

Disabling an add-on turns it off and keeps its data and settings.

```bash
php cmd.php xf:addon-disable <add-on-id>
php cmd.php xf:addon-enable <add-on-id>
```

Without an ID, these commands act on every add-on. `xf:addon-enable` then turns on all of them, including any that were already off before you disabled the rest. Note which are off first, with `php cmd.php xf:addon-list --inactive`.

### Rebuild an add-on

A rebuild imports the add-on's own data again, such as its templates and phrases. Do this if parts of the add-on are missing or its author tells you to.

```bash
php cmd.php xf:addon-rebuild <add-on-id>
```

### Uninstall an add-on

:::danger
Uninstalling an add-on normally deletes everything it stored, such as all the media in Media Gallery. This can't be undone. To turn it off and keep its data, disable it instead.
:::

```bash
php cmd.php xf:addon-uninstall <add-on-id>
```

The add-on's files stay on the server. To remove them too, see [Uninstall an add-on](../../running/system/add-ons/uninstall-an-add-on.md).

## Check that it worked

Run `php cmd.php xf:addon-list` again. The add-on should be there with the version you expect. **Active** should say `Yes` if it's enabled and `No` if it's disabled. An uninstalled add-on is no longer listed.

## Undo the change

- **Install**: uninstall the add-on.
- **Disable or enable**: run the opposite command.
- **Upgrade or uninstall**: [restore your backup](../back-up-and-move/restore.md). Anything posted since the backup is lost.

## Related

- [xf commands](../../reference/commands/xf.md): every option of these commands
- [An add-on has broken the board](../../troubleshooting/add-ons/add-on-broke-the-board.md): what to do if commands fail too
- [An add-on is stuck part-way](../../troubleshooting/add-ons/add-on-stuck.md)
- [Install and manage add-ons](../../running/system/add-ons/index.md): the same tasks in the admin control panel
