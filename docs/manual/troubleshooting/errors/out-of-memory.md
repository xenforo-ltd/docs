---
title: PHP runs out of memory
description: Find what used too much memory when a page, job or upgrade stops, then raise PHP's limit or fix the add-on or image behind it.
type: troubleshooting
covers:
  - troubleshooting:XF:out-of-memory
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

PHP, the software that runs XenForo, sets a limit on the memory that one page or task can use. At the limit, PHP stops the task. You may see a blank page, an error page from the web server, or an upgrade or [rebuild](../../concepts/system/background-jobs.md) that stops partway. [Administrators](../../concepts/groups-and-permissions/administrators.md) see an entry like this in the server error log:

```text
ErrorException: Fatal Error: Allowed memory size of 134217728 bytes exhausted (tried to allocate 20480 bytes)
```

The first number is the limit in bytes. `134217728` is 128 MB.

:::note[XenForo Cloud]
On XenForo Cloud, you can't change PHP's limit. Check whether [an add-on is the cause](#fix-or-disable-an-add-on), then [contact support](../../account/customer-area/contact-support.md).
:::

## Before you start

You need the **View logs** and **View server information** admin permissions, and **Manage add-ons** to upgrade or disable an add-on. To change the limit, you need access to PHP's settings, or your host's help.

## Find what used the memory

1. In the [admin control panel](../../running/system/admin-control-panel/index.md), go to **Logs > Errors > Server error log**.
2. Open each entry that contains "Allowed memory size". Note the file name, and the page address under **Request state**.
3. Choose where to start:
   - The file is in `src/addons/`, in a folder other than `XF`: [fix or disable the add-on](#fix-or-disable-an-add-on).
   - The file is in `src/XF/Image/`: [limit the size of images](#limit-the-size-of-images).
   - The entries come from many files and pages: [raise the limit](#raise-phps-memory-limit).

The file name shows where the memory ran out, which isn't always what used most of it. If one fix doesn't help, try the next.

## Raise PHP's memory limit

XenForo asks PHP for at least 128 MB, whatever the server's own setting is. A change makes a difference only if the limit you set is higher than that.

1. On the dashboard, the first page of the admin control panel, find **PHP `memory_limit`** under **Server environment report**. Write down its value.

2. Set `memory_limit` to a higher value in `php.ini`, PHP's settings file, or in your host's control panel. For example:

   ```ini
   memory_limit = 256M
   ```

3. Restart PHP, or ask your host to.

Reload the dashboard. The report should show the new value. If it doesn't, you may have changed a different `php.ini` from the one your board uses: [PHP information](../../running/system/logs-and-maintenance/view-php-information.md) shows which file PHP loaded. Then repeat what failed. To undo the fix, put the old value back.

Don't set the limit much higher than you need. Several pages can run at once, and each can use up to the limit.

## Fix or disable an add-on

An [add-on](../../concepts/board/add-ons.md) can load more data than fits in memory.

1. [Upgrade the add-on](../../running/system/add-ons/upgrade-an-add-on.md) if there's a newer version.
2. If the error continues, [disable it](../../running/system/add-ons/enable-or-disable-an-add-on.md), and send the log entry to its developer.

Repeat what failed. It should finish, with no new entry in the log. To undo the fix, enable the add-on again.

## Limit the size of images

To resize an image, XenForo opens the whole picture in memory. It asks PHP for more memory when an image needs it, but some servers don't allow that. If you can't raise the limit, lower `maxImageResizePixelCount` in `config.php`, so that XenForo doesn't process the largest images. See [Image and upload settings in config.php](../../installing/config/images-and-uploads.md). Then repeat what failed.

## Run a long task from the command line

For upgrades and commands, XenForo asks PHP to remove the limit. If a rebuild stops in your browser, run it from the [command line](../../installing/command-line/use-the-command-line.md) instead: see [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md). If an upgrade stops, [upgrade from the command line](../../installing/upgrade/upgrade-from-command-line.md).

If the command runs out of memory too, the server itself may have too little. Ask your host.

## If none of these fixed it

Collect your XenForo and PHP versions, the `memory_limit` value, the log entry and what you were doing. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- ["Server errors have been logged" appears](./server-errors-logged.md)
- [Check your server environment](../../installing/install/check-server-environment.md): read PHP's other limits
- [Uploads fail or files are too large](../features/uploads-fail.md)
- [The upgrade stopped partway](../installing-and-upgrading/upgrade-stopped.md)
