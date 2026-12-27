---
title: A one-click upgrade isn't possible
description: Find out why XenForo asks you to upgrade manually, and fix file ownership, PHP or configuration problems that block a one-click upgrade.
type: troubleshooting
covers:
  - troubleshooting:XF:one-click-unavailable
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

You select **Upgrade now** to [upgrade XenForo with one click](../../installing/upgrade/upgrade-with-one-click.md), and the [admin control panel](../../running/system/admin-control-panel/index.md) refuses. For example, the message is "One-click upgrades have been disabled. Please upgrade manually." or starts "The following issue was found when determining if a one-click upgrade is possible:".

Unless your server doesn't meet the new version's requirements, you don't have to fix this to upgrade: you can [upgrade in your browser](../../installing/upgrade/upgrade-in-browser.md) or [from the command line](../../installing/upgrade/upgrade-from-command-line.md) instead.

## Before you start

You need the **Upgrade XenForo** administrator permission (see [You don't have permission to upgrade](./no-upgrade-permission.md)). When a new version is available, **Upgrade now** is on the dashboard and on **Tools > Checks and tests > Check for upgrades**. Most fixes also need access to your server's files, or help from your host. [Back up your board](../../installing/back-up-and-move/back-up.md) before you change files.

After any fix, select **Upgrade now** again. A fix has worked when its message no longer appears.

## Fix file ownership and permissions

This is the cause if the message says "The files are not writable." or "The files are owned by a different user than the upgrade is running as." (the ownership check doesn't apply on Windows servers).

1. Ask your host which user PHP runs as on your web server.
2. Note the current owner and permissions of XenForo's files.
3. Make the files owned by that user and writable by it, or ask your host to.

Select **Upgrade now** again. The **Upgrade XenForo** page should open. To undo the fix, restore the owner and permissions you noted.

## Turn on PHP's ZIP support

This is the cause if the message says "ZipArchive class does not exist."

1. Ask your host to enable PHP's ZIP extension (`ZipArchive`).

## Meet the new version's requirements

If the message says "The following requirements were not met for this upgrade:" after you select **Download and upgrade**, the version you're upgrading to needs something your server lacks.

1. Compare the list with [Server requirements](../../installing/install/server-requirements.md).
2. Ask your host to add what's missing.

Select **Download and upgrade** again to check, which starts the upgrade if the requirements are met. To undo the fix, ask your host to revert the change.

## Turn one-click upgrades back on

This is the cause of "One-click upgrades have been disabled. Please upgrade manually." Someone has turned the feature off in [`config.php`](../../installing/config/add-ons-and-upgrades.md).

1. [Edit `src/config.php`](../../installing/config/edit-config-php.md).
2. Remove the line `$config['enableOneClickUpgrade'] = false;`, then save the file.

## Check for a development installation

"This is a development install (via dev mode)." means [development mode](../../../devs/guides/development-tools/config-settings.md) is on. XenForo doesn't run one-click upgrades on such a board.

1. If this is a live board that doesn't need development mode, [edit `src/config.php`](../../installing/config/edit-config-php.md) and remove `$config['development']['enabled'] = true;`.

"This is a development install (via missing hashes)." means the file `src/addons/XF/hashes.json` is missing. [Upgrade manually](../../installing/upgrade/upgrade-in-browser.md) with a complete [release package](../../account/licenses/download.md).

## Resolve license problems

If XenForo says "There are issues with your license which you must resolve before upgrading.", follow [The upgrade check fails](./upgrade-check-fails.md).

## If none of these fixed it

Copy the whole message and note your XenForo version, then see [Get help with XenForo](../../get-started/get-help.md). A manual upgrade is still available.

## Related

- [Upgrade XenForo with one click](../../installing/upgrade/upgrade-with-one-click.md)
- [Upgrade XenForo in your browser](../../installing/upgrade/upgrade-in-browser.md)
- [Add-on and upgrade settings in config.php](../../installing/config/add-ons-and-upgrades.md)
