---
title: Set up a server cron job to run jobs
description: Trigger jobs from the server with job.php or xf:run-jobs instead of relying on visitors.
type: how-to
covers:
  - acp-task:XF:setup-cron
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

XenForo does slow or scheduled work, such as sending queued emails and updating statistics, in [background jobs](../../concepts/system/background-jobs.md). By default, jobs run when someone visits your board, so on a quiet board they can run late. A server cron job, a command your server runs on a schedule, runs them on time whether or not anyone visits. You need to be able to add scheduled tasks on your server, and the **Manage options** [admin permission](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Find the full path to your board's folder on the server, such as `/var/www/example.com`. It's the folder that contains `cmd.php`.
- Find out which system user PHP runs as for your website, often `www-data` or your hosting account's own user. Run the cron job as that user, so that the website can still change any files the job creates.
- Choose how to add the cron job:
  - If your hosting control panel has a page for cron jobs, [add it there](#add-the-command-in-your-hosting-control-panel). You don't need a terminal.
  - If you manage the server yourself, [add it in a terminal](#add-the-command-in-a-terminal). You need terminal (SSH) access and an account that can use `sudo`.
  - If you can schedule web addresses but not commands, [request `job.php`](#request-jobphp-instead).

## Steps

Add the cron job in one of the first three ways, then [change the option](#change-the-job-run-trigger). Once the option is changed, visits no longer run jobs, so nothing runs until the cron job works.

### Add the command in your hosting control panel

1. In your hosting control panel, open the page for cron jobs.

2. Set the schedule to every minute.

3. Enter this command, with your own path. If your server has several versions of PHP, use the full path to the one your board uses in place of `php`. Your host can tell you what it is.

   ```bash
   php /var/www/example.com/cmd.php xf:run-jobs > /dev/null
   ```

4. Save the cron job.

### Add the command in a terminal

1. On the server, in your board's folder, run the command once as the user the website uses. For example, if that's `www-data`:

   ```bash
   sudo -u www-data php cmd.php xf:run-jobs
   ```

   You should see:

   ```text
   All outstanding jobs have run.
   ```

   If you see an error, see [Command line tools refuse to run](../../troubleshooting/errors/command-line-wrong-user.md).

2. Open that user's cron table:

   ```bash
   sudo crontab -u www-data -e
   ```

3. Add this line, with your own path, and save the file. The five asterisks mean "every minute". If your server has several versions of PHP, use the full path to the one your board uses in place of `php`.

   ```text
   * * * * * php /var/www/example.com/cmd.php xf:run-jobs > /dev/null
   ```

### Request job.php instead

If you can't run commands, use your host's or another scheduling service to request this address every minute, with your board's own address in place of `<board-url>`:

```text
<board-url>/job.php
```

Each request stops starting new work after about 8 seconds, but the command can keep working for most of a minute. Use the command if you can, especially on a busy board.

### Change the job run trigger

1. In the admin control panel, go to **Setup > Options > System and performance**.
2. Set **Job run trigger** to **Server based trigger**, then select **Save**. If you can't see the option, select **Enable advanced mode.** on that page. See [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

## Check that it worked

1. Wait 15 minutes.
2. In the admin control panel, go to **Tools > Cron entries**. You need the **Manage cron entries** admin permission.
3. Find **Rebuild forum statistics**, which runs every 10 minutes. Its **Next run** time should be in the future.

If jobs stop for more than an hour, the dashboard says "There are scheduled jobs outstanding which have not run." to administrators with the **View server information** admin permission. See [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md).

## Undo the change

In **Setup > Options > System and performance**, set **Job run trigger** back to **Activity based trigger** and select **Save**. Then remove the cron job.

## Related

- [How cron entries run](../../concepts/system/cron-entries.md): the scheduled tasks inside XenForo, which the server cron job sets off
- [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md)
- [Use the command line tools](../command-line/use-the-command-line.md)
- [xf commands](../../reference/commands/xf.md): the options for `xf:run-jobs`
