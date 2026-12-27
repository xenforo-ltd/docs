---
title: The server no longer meets requirements
description: Fix the requirement errors on the dashboard, such as a missing PHP extension after a PHP change or a folder XenForo can't write to.
type: troubleshooting
covers:
  - troubleshooting:XF:requirements-no-longer-met
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The [admin control panel](../../running/system/admin-control-panel/index.md) dashboard says "The following errors occurred while verifying that your server still meets the minimum requirements:" and lists what's wrong. It typically follows a PHP upgrade, a change by your host or a move to another server. Administrators who can view server information see it.

## Before you start

You need to be able to change your server's PHP settings and folder permissions, or ask your host to. Copy the errors from the dashboard. [Server requirements](../../installing/install/server-requirements.md) lists everything XenForo needs.

After each fix, reload the dashboard. The errors you fixed should be gone.

## Add missing PHP extensions

These errors start "The required PHP extension" or "The required PHP extensions". A new PHP version often has its own set of extensions.

1. Ask your host to install or enable each extension named, for the PHP version your board uses. For GD, the error may ask for JPEG support.

You can see what PHP has loaded in [PHP information](../../running/system/logs-and-maintenance/view-php-information.md).

## Make data folders writable

These errors say "The directory" or "All directories under" a path "must be writable". XenForo saves files in its `data` and `internal_data` folders.

1. Note the current permissions of the folder named.
2. Change the permissions so that PHP can write to the folder and every folder inside it. The message suggests `chmod 0777`; your host may have a narrower setting that works.

To undo the fix, restore the permissions you noted.

## Enable disabled PHP functions

This error says "Your server has disabled a fundamental core PHP function" and names it.

1. Remove the function from the `disable_functions` setting in `php.ini`, or ask your host to.
2. Restart PHP, if your host doesn't do it for you.

## Fix a "PHP 7.2.0 or newer" error

If PHP is older than 7.2.0, the board shows "PHP 7.2.0 or newer is required." instead of any page.

1. Switch your server back to a PHP version that meets the [server requirements](../../installing/install/server-requirements.md).

Reload the board. The message should be gone.

## If none of these fixed it

Note the errors, your XenForo and PHP versions and what changed on the server, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Server requirements](../../installing/install/server-requirements.md)
- [View PHP information](../../running/system/logs-and-maintenance/view-php-information.md)
- [Move your board to a new server](../../installing/back-up-and-move/move-server.md)
