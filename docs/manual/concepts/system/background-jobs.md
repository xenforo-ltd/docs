---
title: Background jobs and the job queue
description: How XenForo runs long tasks such as rebuilds and mass emails in the background in small steps, and how jobs are triggered.
type: explanation
covers:
  - concept:XF:background-jobs
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A job is a task that XenForo runs separately from the page that asked for it, because it would take too long or has to happen later. Sending an email to every member is a job. So is rebuilding the [search index](./search.md). Jobs wait in a list called the job queue until something triggers them. Administrators need to know what that trigger is, because when jobs don't run, notification emails aren't sent and scheduled tasks stop.

## How a job runs

A web page has to finish within seconds, but some tasks take minutes or hours. XenForo splits a long job into small steps. It works for a few seconds (up to about 8 by default), saves how far it got, and carries on from there in the next step. If it's interrupted, it can continue from the last saved step.

For example, suppose you rebuild the search index on a board with a million [posts](../content/threads-and-posts.md). The job indexes a batch of posts, notes the last one it reached, and repeats until none are left. Members can use the board while it works.

## What triggers jobs

There are two kinds of job, and they start in different ways.

**Automatic jobs** run without anyone watching. They include most notification emails, alerts about new posts, and the [cron entries](./cron-entries.md) that run on a schedule. The **Job run trigger** [option](../board/options.md) decides what sets them off:

- **Activity based trigger** is the default. When someone opens a page while a job is due, their browser sends a second request in the background, and that request runs the job. The visitor doesn't wait for it. If nobody visits the board, automatic jobs wait until somebody does.
- **Server based trigger** stops page views from triggering jobs. Instead, your server runs a XenForo command every minute, whether or not the board has visitors. You must set up that server cron job yourself, or automatic jobs stop: see [Set up a server cron job to run jobs](../../installing/server/set-up-cron-job.md).

The option is in **Setup > Options > System and performance**. It's an advanced option, so you may need to select **Enable advanced mode.** on that page to see it.

:::note[XenForo Cloud]
On XenForo Cloud, the job run trigger is set up for you when your board is created. You don't need to set up a server cron job.
:::

**Manual jobs** start when an administrator does something in the admin control panel that needs follow-up work, such as rebuilding a cache, changing [permissions](../groups-and-permissions/permissions.md) or installing an [add-on](../board/add-ons.md). The admin control panel shows a **Processing...** message and runs the job step by step in your browser. Keep that page open until it finishes. If you close it, the job stops where it was and stays in the queue. The server cron job doesn't pick it up, so you have to run it yourself: see [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md).

## When jobs are late or fail

The admin control panel's dashboard warns administrators who have the **View server information** [admin permission](../groups-and-permissions/administrators.md) about waiting jobs:

- "There are scheduled jobs outstanding which have not run. Jobs may not be getting triggered when expected." An automatic job is more than an hour late. With the activity based trigger, you can see this when you're the first visitor for a while. Your visit triggers the jobs, so reload the dashboard after a minute. If the message stays, see [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md).
- "There are manual rebuild jobs awaiting completion." A manual job was interrupted. Select **Continue running them.** next to the message.

If an automatic job hits an error, XenForo records it in the [server error log](../../running/system/logs-and-maintenance/review-server-error-log.md). Some jobs are then tried again. An email that can't be sent, for example, gets five more attempts over about 21 hours. Other jobs are removed from the queue.

Automatic jobs also pause when XenForo's files have been replaced with a newer version but the upgrade hasn't been run. They start again once the upgrade is complete.

## Related

- [Run outstanding jobs](../../running/system/logs-and-maintenance/run-outstanding-jobs.md)
- [Rebuild jobs are waiting or stuck](../../troubleshooting/errors/rebuild-jobs-waiting.md)
- [How cron entries run](./cron-entries.md)
- [System and performance options](../../reference/options/system-and-performance.md): the **Job run trigger** option
- [Performance settings in config.php](../../installing/config/performance.md): for self-hosted boards, how long each step may run
- [xf commands](../../reference/commands/xf.md): the command that runs jobs
