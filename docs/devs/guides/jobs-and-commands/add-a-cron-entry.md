---
title: Add a cron entry
description: Add a cron entry that runs a class method on a schedule through the job queue.
type: how-to
covers:
  - extension-point:XF:cron-entry
  - route:XF:admin:cron
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [cron entry](../../../manual/concepts/system/cron-entries.md) calls a PHP method of yours at the times you set, such as every hour or each Monday. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, add one for work that nobody starts by hand: clearing old records, updating totals or sending a digest. XenForo runs it through the [job queue](../../concepts/data/job-queue.md), so nothing has to be set up on the server.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- To use the admin control panel, you need the **Manage cron entries** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).
- The example method enqueues the `ItemExpiry` job from [Create a job](./create-a-job.md).

## Steps

### Create the entry and its method

1. Run this in the board's root directory, where `cmd.php` is. It creates an entry that runs every day at 04:15 UTC:

   ```bash
   php cmd.php xf-make:cron Demo/Example:demoExpireItems \
     --class=Cron/Items --method=expireItems \
     --title="Expire old items" \
     --schedule=daily --hours=4 --minutes=15
   ```

   The output ends with `Cron entry 'demoExpireItems' registered (4:15)`.

2. Open `Cron/Items.php` in your add-on, and fill in the method:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Cron;

   use Demo\Example\Job\ItemExpiry;

   class Items
   {
       public static function expireItems(): void
       {
           \XF::app()->jobManager()->enqueueUnique(
               'demoExampleItemExpiry',
               ItemExpiry::class,
               ['cutoff' => \XF::$time - 365 * 86400],
               false
           );
       }
   }
   ```

The entry ID, `demoExpireItems`, can have up to 25 letters and numbers. The admin control panel also accepts underscores, but the command removes them. The ID must be unique on the board, so start it with something of your own.

The method must be public and static. Keep it short: all the cron entries that are due share one job, so a slow method holds up the others. Put slow work in a job of its own, as here. If the method throws an exception, XenForo records it in the server error log and calls the method again at the next scheduled time.

### Choose the schedule

`--schedule` takes `hourly` (at 10 minutes past), `daily` (at midnight), `weekly` (Sunday at midnight) or `monthly` (midnight on the 1st). These options change a preset, or replace it:

| Option | Values |
| --- | --- |
| `--minutes` | `0` to `59` |
| `--hours` | `0` to `23`, in UTC |
| `--dom` | Days of the month, `1` to `31` |
| `--dow` | Days of the week, `0` (Sunday) to `6` (Saturday). Not together with `--dom` |

Separate several values with commas, as in `--minutes=0,30`. `-1` means any. Without a preset, the entry runs at minute 0 of every hour of every day, except for what you set: `--dow=1` alone runs 24 times each Monday. A day that a month doesn't have, such as the 31st, falls in the first days of the next month instead.

The time is the earliest that the entry can run. On a quiet board it can be hours later, and an entry that missed several runs is called once, not once for each. Don't assume in your method that it ran at the last scheduled time.

### Use the admin control panel instead

If you've already written the method, you can add the entry with a form.

1. Go to **Tools > Cron entries** (`admin.php?cron/`), then select **Add cron entry**.
2. Enter a **Cron entry ID** and a **Title**.
3. In **Cron callback**, enter the class, `Demo\Example\Cron\Items`, and the method, `expireItems`.
4. Set **Run on type of day**, **Run at hours** and **Run at minutes**.
5. In **Add-on**, select your add-on, then select **Save**.

## Check that it worked

1. Go to **Tools > Cron entries**. Your entry shows its **Next run**, in your own time zone.
2. Select the **Run now** icon (circular arrows) in its row, then select **Run now** to confirm. You see "Cron entry was run successfully.", or the error if your method throws one.

**Run now** calls the method straight away, but a job that the method enqueues still waits for the queue. To run it, use `php cmd.php xf:run-jobs`, as in [Create a job](./create-a-job.md).

The entry is also in your add-on's [development output](../../concepts/add-ons/development-output.md), in `_output/cron_entries`. On boards that install your add-on, administrators can turn the entry on or off, but they can't change its schedule. Upgrading your add-on keeps their choice.

## Undo the change

In the list, select the delete icon in the entry's row and confirm, then delete the method. What the task already did stays done. Boards that already have your add-on lose the entry when they upgrade to a version without it.

## Related

- [Manage cron entries](../../../manual/running/system/logs-and-maintenance/manage-cron-entries.md): the same list, for administrators
- [Cron entries](../../../manual/reference/cron-entries.md): the ones that come with XenForo
- [xf-make commands](../../reference/commands/xf-make.md): every option of `xf-make:cron`
