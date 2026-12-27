---
title: Rebuild jobs are waiting or stuck
description: Finish, restart or cancel a rebuild when the dashboard says manual rebuild jobs are awaiting completion.
type: troubleshooting
covers:
  - troubleshooting:XF:rebuild-jobs-waiting
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

The [admin control panel](../../running/system/admin-control-panel/index.md) says "There are manual rebuild jobs awaiting completion. Continue running them." Some changes, such as rebuilding a [cache](../../concepts/system/caching.md), changing [permissions](../../concepts/groups-and-permissions/permissions.md) or installing an [add-on](../../concepts/board/add-ons.md), start a [job](../../concepts/system/background-jobs.md) that runs in an administrator's browser. The message means that one of these jobs stopped before it finished. Until it does, parts of the board can show old or incomplete information. Any administrator who sees the message can usually fix it.

The message appears on the dashboard, for [administrators](../../concepts/groups-and-permissions/administrators.md) with the **View server information** permission, and on **Tools > Data maintenance > Rebuild caches**, for those with **Rebuild caches**.

After each fix, wait about three minutes, then reload the dashboard. The message should be gone. For that long after a job last ran, the message is hidden even if the job stopped early.

## Continue the job

The usual cause is that someone closed the page, or lost their connection, while it said **Processing...**.

1. Ask your other administrators whether one of them is running a rebuild now. If so, let it finish.
2. Select **Continue running them.** in the message.
3. Keep the **Processing...** page open until it closes by itself. A large board can take hours.

The job carries on from where it stopped, so you don't lose the work already done.

## Find the error that stops the job

If the job stops with an error, it stays in the queue. Continuing it runs into the same error.

1. Go to **Logs > Errors > Server error log**, which needs the **View logs** permission, and open the latest entry.

2. Fix what it describes:

   - If it names an add-on, look for an update or ask its author. If you were installing or upgrading that add-on, see [An add-on is stuck part-way](../add-ons/add-on-stuck.md).
   - If it says "Allowed memory size", see [PHP runs out of memory](./out-of-memory.md).
   - If it says "Permission denied", see [A directory isn't writable](./directory-not-writable.md).

3. Select **Continue running them.** again.

## Run the job from the command line

If the job stops without an error, or the message goes away and comes back about 15 minutes later, the web server may be ending the job before a step finishes. The command line doesn't have the web server's time limit.

:::note[XenForo Cloud]
On XenForo Cloud, there's no command line. [Contact support](../../account/customer-area/contact-support.md) instead.
:::

1. On the server, in your board's folder, run this as the user PHP runs as for your website, such as `www-data`. See [Use the command line tools](../../installing/command-line/use-the-command-line.md).

   ```bash
   sudo -u www-data php cmd.php xf:run-jobs --manual-only --max-execution-time=0
   ```

2. Wait until it says "All outstanding jobs have run."

Without `--manual-only`, the command runs only scheduled jobs and leaves these waiting. If it stops with an error, fix that error as in the section above.

If you can't use the command line, lower `jobMaxRunTime` in `config.php` so that each step is shorter. See [Performance settings in config.php](../../installing/config/performance.md).

## Cancel the job

If you can't fix the error and don't need the job, you may be able to cancel it. Only some jobs allow this.

:::warning
Canceling doesn't reverse the work already done. For example, if you cancel the deletion of a [forum](../../concepts/forums/index.md)'s content, what's already deleted stays deleted, and the rest remains.
:::

1. Select **Continue running them.** in the message.
2. Select **Cancel** at the top of the **Processing...** page. If there's no such button, the job can't be canceled.

If you canceled a rebuild, start it again from **Tools > Data maintenance > Rebuild caches** when you've fixed the cause.

## If none of these fixed it

Note your XenForo version, the text on the **Processing...** page and the server error log entry, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md)
- [Rebuild caches and counters](../../running/system/logs-and-maintenance/rebuild-caches.md)
- [Scheduled jobs aren't running](./jobs-not-running.md): for the message about scheduled jobs
