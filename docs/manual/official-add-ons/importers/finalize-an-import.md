---
title: Finalize an import
description: Rebuild caches when the steps finish and review what was imported.
type: how-to
covers:
  - acp-task:XFI:finalize
replaces:
  - /manual/importing/import-completion
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

When an [import from other forum software](./index.md) has copied its last item, you still have to finalize it. XenForo then rebuilds its [caches](../../concepts/system/caching.md), the stored copies of things such as [permissions](../../concepts/groups-and-permissions/permissions.md) and each thread's latest reply. Until you do this, some imported content may not show correctly. You need to be an administrator with the **Import data** [admin permission](../../concepts/groups-and-permissions/administrators.md).

:::note[XenForo Cloud]
XenForo can do the import for you. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Before you start

- [Run the import](./run-an-import.md) until every step has finished.
- Have the old forum's numbers of members, threads and posts ready to compare.

## Steps

### Finalize in the admin control panel

1. When the last step finishes in your browser, the **Finalize import** page opens. If you ran the import from the command line, go to **Tools > Data maintenance > Import data** to open it.
2. Compare the numbers under **Import totals** with the old forum. If one is far too low, see [An import stops or fails](./import-fails.md) before you go on.
3. Select **Finalize import**, and keep the page open while XenForo works. On a large board this can take a while.
4. On the **Import complete!** page, write down the name next to [**Import log table**](./import-log-table.md). You need it to redirect old links, or to import a gallery or resources later.
5. If the page lists **Username conflicts** or **Email conflicts**, copy the lists. They show which [members were renamed](./imported-users-and-passwords.md), and you can't open them again after the next step.
6. Select **Complete import**. You should see "Your import has been completed successfully."

Don't leave out step 6. Until then, XenForo treats the import as still running: you can't start another one, and [activity summary emails](../../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) aren't sent.

### Finalize from the command line

1. In your board's folder on the server, [run this command](../../installing/command-line/use-the-command-line.md):

   ```bash
   php cmd.php xf:import-finalize
   ```

2. When it asks "Would you like to view any import notes and complete the import?", enter `y`. It shows the totals, any conflicts and the name of the import log table, then ends with:

   ```text
   The import has been finalized and completed and is ready for use.
   ```

3. Copy the conflicts and the table's name. If you entered `n` instead, they're still on the **Import data** page, where you select **Complete import**.

### Rebuild what finalizing leaves out

1. [Rebuild the search index](../../running/system/logs-and-maintenance/rebuild-the-search-index.md). Until you do, searches don't find imported content.
2. [Rebuild the daily statistics](../../running/system/logs-and-maintenance/rebuild-daily-statistics.md) if you want the graphs to include the old forum's history.

If you closed the board for the import, [open it again](../../running/system/logs-and-maintenance/close-the-board.md) once you've made the checks below.

On the [Rebuild caches](../../running/system/logs-and-maintenance/rebuild-caches.md) page, leave **Rebuild message counts** and **Rebuild reaction score** alone unless you want to replace the figures that came from the old forum.

## Check that it worked

- The forum list shows the imported forums, with their latest posts.
- A few threads open with their replies, attachments and polls.
- Private forums are hidden when you're logged out, and from an ordinary member.
- A member can [log in with their old password](./imported-users-and-passwords.md).

If you closed the page while XenForo was finalizing, the rebuild may not have finished. [Continue it from the dashboard](../../running/system/logs-and-maintenance/run-outstanding-jobs.md).

## Undo the change

There's no button that removes an import. [Restore the backup](../../installing/back-up-and-move/restore.md) you made before it, which also loses anything posted since. The old forum isn't changed, so you can import it again.

## Related

- [vBulletin link redirects](../vbulletin-redirects/index.md): send visitors from old vBulletin links to the right place
- [Media Gallery imports](../media-gallery/importing/index.md): bring over the old forum's gallery next
- [Import from another Resource Manager](../resource-manager/running/import-from-another-resource-manager.md)
- [Resume, cancel or restart an import](./resume-or-restart-an-import.md)
