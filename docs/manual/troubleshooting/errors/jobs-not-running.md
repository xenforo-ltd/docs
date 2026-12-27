---
title: Scheduled jobs aren't running
description: Get jobs running again when the dashboard says they're outstanding, or emails and scheduled tasks don't happen.
type: troubleshooting
covers:
  - troubleshooting:XF:jobs-not-running
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

XenForo sends emails, ends bans and does other slow or scheduled work in [background jobs](../../concepts/system/background-jobs.md). When they stop, the dashboard of the [admin control panel](../../running/system/admin-control-panel/index.md) says "There are scheduled jobs outstanding which have not run. Jobs may not be getting triggered when expected." You may notice first that notification emails don't arrive, or that expired bans stay in place. An administrator can fix this, sometimes with help from whoever manages the server.

:::note[XenForo Cloud]
On XenForo Cloud, what triggers jobs is set up for you. If the message stays, [contact support](../../account/customer-area/contact-support.md).
:::

## Before you start

The message shows only to [administrators](../../concepts/groups-and-permissions/administrators.md) with the **View server information** permission. You also need **Manage options**, **Manage cron entries** and **View logs** for the steps here.

After each fix, wait five minutes and reload the dashboard. The message should be gone. A [server cron job](../../installing/server/set-up-cron-job.md) takes longer to confirm, as [Test the server cron job](#test-the-server-cron-job) explains.

## Wait a minute on a quiet board

By default, a visit to the board is what makes jobs run. If nobody has visited for over an hour, you see the message because you're the first, and your own visit starts the jobs.

1. Wait a minute, then reload the dashboard.

If the message goes away, nothing is broken. To run jobs on time whether or not anyone visits, [set up a server cron job](../../installing/server/set-up-cron-job.md), a command that your server runs on a schedule.

## Check what triggers jobs

One option decides what makes jobs run, and the rest of the fix depends on it.

1. Go to **Setup > Options > System and performance**.
2. Find **Job run trigger**. If it isn't there, [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).
3. If it's set to **Server based trigger** but nobody set up a cron job on the server, select **Activity based trigger**, then **Save**. Check this after a move to another server, because a cron job belongs to the server, not to the board's files.

To undo the fix, select **Server based trigger** again once the server has a cron job.

## Test the server cron job

If **Server based trigger** is right for your board, check the cron job itself.

1. On the server, in your board's folder, run the job command as the user PHP runs as for your website, such as `www-data`:

   ```bash
   sudo -u www-data php cmd.php xf:run-jobs
   ```

2. Read the result:

   - "All outstanding jobs have run." means that the command works, so the server isn't running it on schedule. Compare the cron job with [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md): its schedule, its user and the full path to `cmd.php`.
   - "Jobs cannot be run at this time." means that XenForo's files and its database are different versions, usually because an upgrade isn't finished. [Finish the upgrade](../installing-and-upgrading/site-being-upgraded.md).
   - For a message about `forceCliUser` or the PHP version, see [Command line tools refuse to run](./command-line-wrong-user.md).

Running the command by hand also clears the dashboard message for a while. The cron job is fixed if the message hasn't come back two hours later.

## Test job.php

With **Activity based trigger**, visitors' browsers request a file called `job.php`. If something blocks it, no jobs run.

1. Open this address in a private browser window, with your board's own address:

   ```text
   <board-url>/job.php
   ```

   A working board shows a short line that starts `{"more":`.

2. If you see an error, a login prompt or a "not found" page instead, ask your host what blocks the file.

3. If the line contains `"skipped":true`, [finish the upgrade](../installing-and-upgrading/site-being-upgraded.md).

## Check for a job or task that fails

If the message is gone but one kind of work still doesn't happen, look at that task.

1. Go to **Logs > Errors > Server error log** and look for errors from around the time the task was due. An error that names an [add-on](../../concepts/board/add-ons.md) is one to send to its author.
2. Go to **Tools > Cron entries** and find the task. If it has no **Next run** time, it's turned off, or the add-on it belongs to is. [Turn it on](../../running/system/logs-and-maintenance/manage-cron-entries.md).

If only email is affected, see [Email isn't sending](../email/email-not-sending.md).

## If none of these fixed it

Note your XenForo version, the **Job run trigger** setting, what `job.php` or the command showed, and any errors from the server error log. Then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [How cron entries run](../../concepts/system/cron-entries.md)
- [Rebuild jobs are waiting or stuck](./rebuild-jobs-waiting.md): for the message about manual rebuild jobs
- [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md)
