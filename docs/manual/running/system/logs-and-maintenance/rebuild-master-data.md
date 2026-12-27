---
title: Rebuild master data
description: Restore XenForo's original templates, phrases and option definitions from its files when some are missing or damaged.
type: how-to
covers:
  - acp-task:XF:rebuild-master-data
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

Master data is the set of originals that XenForo comes with, such as its [templates](../../../concepts/styles-and-languages/templates.md) (the HTML of each page), its [phrases](../../../concepts/styles-and-languages/phrases.md) (the text on the page) and its [options](../../../concepts/board/options.md). XenForo loads them from its files into the database when you install or upgrade. If some go missing, for example after an incomplete restore, parts of pages can disappear or show a name such as `button.save` in place of text. Rebuilding loads the originals again. To do it in a browser, you need an [administrator](../../../concepts/groups-and-permissions/administrators.md) account (no particular permission). From the command line, you need access to the server.

The rebuild keeps your content, members, option values, and the templates and phrases you've customized. It covers XenForo only. If an [add-on's](../../../concepts/board/add-ons.md) templates or phrases are missing, [rebuild the add-on](../add-ons/rebuild-an-add-on.md) instead.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md).
- [Run a file health check](../../../installing/maintenance/check-file-health.md). The rebuild copies what's in XenForo's files, so replace any that are missing or damaged first.

## Steps

Use either method. On a large board, the command line avoids browser timeouts.

### In your browser

1. Open `<board-url>/install/`, with your board's address in place of `<board-url>`.

2. If you see **Upgrade system login**, log in with your administrator account.

   The next page is titled **No upgrade available** and says "You are already running the current version", followed by your version. If you see **Upgrade system** instead, XenForo's files are newer than your database, and you need to [finish the upgrade](../../../installing/upgrade/upgrade-in-browser.md).

3. Select **Rebuild master data**. The rebuild starts straight away.

4. Keep the page open until it finishes.

### From the command line

1. In a terminal on the server, go to your board's folder. See [Use the command line tools](../../../installing/command-line/use-the-command-line.md) if you haven't done this before.

2. Run the rebuild:

   ```bash
   php cmd.php xf:rebuild-master-data
   ```

   It shows its progress, and ends with a line like this:

   ```text
   Master data rebuilt successfully. Time taken to import and rebuild: 48.27s
   ```

## Check that it worked

In the browser, the last page is titled **Upgrade complete** and says "Your upgrade to `<version>` has completed successfully!", although your version hasn't changed. If it says the upgrade has failed, select **Retry now**.

Then open the page that had something missing. If it still looks wrong, see [Pages look broken after an upgrade](../../../troubleshooting/installing-and-upgrading/pages-broken-after-upgrade.md).

## Undo the change

There's no way to undo a rebuild other than to [restore your backup](../../../installing/back-up-and-move/restore.md).

## Related

- [Repair missing database tables](../../../installing/command-line/repair-database.md): do this first if a whole table is missing
- [Rebuild caches and counters](./rebuild-caches.md): for wrong counts rather than missing text
- [xf commands](../../../reference/commands/xf.md)
