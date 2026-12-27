---
title: Rebuild daily statistics
description: Work out the figures behind the statistics page again, for example after an import or when some days are missing.
type: how-to
covers:
  - acp-task:XF:rebuild-daily-statistics
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo records figures for each day, such as the number of new threads and registrations, and shows them as [graphs on the statistics page](./view-board-statistics.md). Rebuilding works them out again for the board's whole history, from the content it has now. Do it after [importing content](../../../official-add-ons/importers/index.md) from other forum software, or when days are missing because the scheduled task that records them didn't run. You need to be an administrator with the **Rebuild caches** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Make a backup, because replaced figures can't be brought back without one. See [Back up your board](../../../installing/back-up-and-move/back-up.md) or, on XenForo Cloud, [Back up now](../../../xenforo-cloud/backups/back-up-now.md).
- Expect some old figures to change. Content that has been deleted since then is no longer counted.
- **Users active** can't be worked out for past days, because XenForo stores only each member's latest visit. It doesn't fill in missing **Users active** days. It also replaces the figure on one day in every batch (every 28 days by default, or 500 from the command line) with the number of members active in the last 24 hours. Ignore those days in the graph afterwards.

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Rebuild caches**, then scroll down to **Rebuild daily statistics**.

2. Leave **Days to process per page** at `28`.

3. Leave **Delete existing cached data** clear. Without it, a day keeps its old figure when the rebuild finds nothing to count. Select it only if the stored figures are wrong and you want to start again.

   :::danger
   The next step replaces stored figures. If you selected **Delete existing cached data**, it first deletes all of them, including every **Users active** figure, and XenForo can't work those out again.
   :::

4. Select **Rebuild now**. Keep the page open until it says "Cache rebuilt successfully."

On a self-hosted board, you can [run a command](../../../installing/command-line/use-the-command-line.md) in your board's folder instead. It handles 500 days at a time unless you change that with `--batch`. Add `--delete` to delete the existing figures first, as **Delete existing cached data** does.

:::danger
The command replaces stored figures. With `--delete`, it first deletes all of them, including every **Users active** figure, and XenForo can't work those out again.
:::

```bash
php cmd.php xf-rebuild:stats
```

## Check that it worked

Go to **Logs > Statistics**, which needs the **View statistics** admin permission, and choose dates that include the missing or imported days. They now have figures. Today's are incomplete until the next day, when XenForo records them again.

## Undo the change

You can't undo a rebuild from the admin control panel. The earlier figures exist only in your backup, and restoring it also returns everything else on the board to that point.

## Related

- [Rebuild caches and counters](./rebuild-caches.md): the other tools on that page
- [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md): why days can be missing
- [xf-rebuild commands](../../../reference/commands/xf-rebuild.md)
