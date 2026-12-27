---
title: The dashboard warns about an old config file
description: Remove the XenForo 1 configuration file that's left in library/config.php, without touching the file your board uses.
type: troubleshooting
covers:
  - troubleshooting:XF:old-config-file
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 13
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

The [admin control panel](../../running/system/admin-control-panel/index.md) dashboard says "Your old config file at `library/config.php` is still available on the server." XenForo 1 kept its settings, including the database password, in that file. XenForo 2 uses `src/config.php`, so the old file is a leftover. Administrators who can view server information see the warning.

## Before you start

You need access to your board's files. [Back up your board](../../installing/back-up-and-move/back-up.md), including its files, first.

## Remove the old file

1. Open your board's folder on the server.

2. Check that `src/config.php` exists. That's the file your board uses, so leave it alone.

3. If you want to keep a copy of `library/config.php`, download it to your computer and store it securely, as it contains a password.

   :::danger
   Deleting a file on the server can't be undone from XenForo. Delete `library/config.php` only, not `src/config.php`.
   :::

4. Delete `library/config.php`.

Reload the dashboard. The warning should be gone.

To undo the fix, upload your copy back to `library/config.php`, or restore the file from your backup.

## If none of these fixed it

If the warning remains, check that you deleted the file from the folder your board runs from. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [The config.php file](../../installing/config/index.md)
- [Read the admin control panel dashboard](../../running/system/admin-control-panel/read-the-dashboard.md)
