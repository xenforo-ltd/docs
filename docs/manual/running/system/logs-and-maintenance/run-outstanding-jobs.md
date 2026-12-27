---
title: Run outstanding jobs
description: Finish rebuilds and mass messages that were interrupted, and run overdue background jobs, from the admin control panel or the command line.
type: how-to
covers:
  - acp-task:XF:run-outstanding-jobs
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 16
---

XenForo does long tasks as [background jobs](../../../concepts/system/background-jobs.md). Some run in your browser after you start them, such as a [cache](../../../concepts/system/caching.md) rebuild or an email to all members. If you close the page before one of these manual jobs finishes, it waits until an administrator continues it. Others are automatic, such as [cron entries](../../../concepts/system/cron-entries.md) (scheduled tasks), and normally run without you. An administrator can run either kind when it's waiting. To see the messages about waiting jobs, you need the **View server information** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- To run jobs from the command line, you need access to your board's server. On XenForo Cloud, there's no command line.

## Steps

### Continue a manual job in the admin control panel

1. Open the first page of the [admin control panel](../admin-control-panel/index.md), the dashboard. If a manual job is waiting, it says "There are manual rebuild jobs awaiting completion." The message can take about three minutes to appear after a job stops.
2. Select **Continue running them.** next to the message.
3. Keep the **Processing...** page open. When every waiting job is finished, you return to the admin control panel.

If there's no message but you know that a job was interrupted, open `<board-url>/admin.php?tools/run-job`, with your board's address in place of `<board-url>`. This works without the **View server information** permission.

Some jobs show a **Cancel** button. It removes the job from the queue without finishing it. What the job has already done stays done.

### Run automatic jobs that are overdue

If the dashboard says "There are scheduled jobs outstanding which have not run", wait a minute, then reload it. By default, opening a page sets off automatic jobs, so on a quiet board your own visit can be enough. If the message stays, there's no button for these jobs. Find the cause in [Scheduled jobs aren't running](../../../troubleshooting/errors/jobs-not-running.md), or run them once from the command line.

:::note[XenForo Cloud]
On XenForo Cloud, if the message stays, [contact support](../../../account/customer-area/contact-support.md).
:::

### Use the command line

1. In a terminal on the server, go to your board's folder. See [Use the command line tools](../../../installing/command-line/use-the-command-line.md) if you haven't done this before.

2. Run the kind of job that's waiting. For automatic jobs:

   ```bash
   php cmd.php xf:run-jobs --max-execution-time=0
   ```

   For manual jobs, which the first command leaves out:

   ```bash
   php cmd.php xf:run-jobs --manual-only --max-execution-time=0
   ```

   Each ends with this line:

   ```text
   All outstanding jobs have run.
   ```

`--max-execution-time=0` keeps the command going until no jobs are due. Without it, the command stops starting work after 55 seconds, and shows the same line even if some jobs are still waiting.

## Check that it worked

Reload the dashboard. The message about waiting jobs should be gone. If a job stops at the same point each time, see [Rebuild jobs are waiting or stuck](../../../troubleshooting/errors/rebuild-jobs-waiting.md).

## Related

- [Set up a server cron job to run jobs](../../../installing/server/set-up-cron-job.md): run automatic jobs on time, even on a quiet board
- [Rebuild caches and counters](./rebuild-caches.md)
- [Manage cron entries](./manage-cron-entries.md): run one scheduled task now
- [xf commands](../../../reference/commands/xf.md): every option of `xf:run-jobs`
