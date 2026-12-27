---
title: The job queue
description: "What runs XenForo's background work and when: batches, automatic and manual jobs, unique keys, and what happens after an error."
type: explanation
covers:
  - concept:XF:job-queue
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The job queue holds work that's too slow for a page request, or that has to happen later: sending emails, rebuilding counts, deleting thousands of records. Each piece of work is a job, an object that XenForo runs a few seconds at a time until it's finished. As an add-on developer, you need to know what runs jobs, because it decides who waits, how late a job can be, and what your code can rely on. To write one, see [Create a job](../../guides/jobs-and-commands/create-a-job.md).

## Batches

Each waiting job is a row in the `xf_job` table. It holds the job's class, its data and the time it's due. To run a job, XenForo's job manager creates the object from the class and data, and calls its `run()` method with a time limit. The limit is 8 seconds at most, unless the board's [`jobMaxRunTime` setting](../../../manual/installing/config/performance.md) changes it.

The job does as much as fits in that time, then returns a result:

- **Complete**: the work is done, and XenForo deletes the row.
- **Resume**: there's more to do. XenForo saves the job's data, including how far it got, for the next run.
- **Try again later**: something outside the job failed, such as a mail server. XenForo sets a new due time.
- **Failed**: XenForo deletes the row.

Nothing stops a job that ignores the limit. The jobs behind it in the same run wait, and the web server may end the request.

Jobs that are due run in order of priority, highest first, then by due time. The default priority is 100.

## Automatic and manual jobs

Every job is one of two kinds. The kind decides what runs it.

**Automatic jobs** run in the background. The **Job run trigger** [advanced option](../../../manual/running/system/admin-control-panel/show-advanced-options.md), under **Setup > Options > System and performance**, sets how they start:

- **Activity based trigger**, the default: when a job is due, the next page that anyone opens tells their browser to request `job.php`. The browser keeps requesting it until no job is due. When a form on the page adds a job, the browser usually starts it straight away. If nobody visits, nothing runs.
- **Server based trigger**: the [server cron job](../../../manual/installing/server/set-up-cron-job.md) runs the `xf:run-jobs` command every minute.

So an automatic job can start late, and it runs as a guest, not as the member whose action created it. Pass a user ID in the job's data if it matters: see [The visitor and acting as another user](../architecture/visitor.md).

**Manual jobs** run in front of an administrator, who sees a **Processing...** message until they finish. Installing an [add-on](../../../manual/concepts/board/add-ons.md) and rebuilding a cache work this way. If the administrator closes the page, the job stays in the queue until someone continues it: neither trigger picks it up. Only the admin control panel, the command line, and XenForo's installer can create manual jobs. Elsewhere, such as on a public page, XenForo makes the job automatic.

There's also a middle way for public pages: `enqueueAutoBlocking()` adds an automatic job, and the page that submitted the form shows a progress message until it's done. XenForo uses it for the approval queue. The job still finishes in the background if the member leaves.

## Unique jobs

A job can have a unique key, such as `demoExampleRebuild`. The queue holds at most one job for each key. What happens when you add another with the same key depends on when:

- **In the same request**, XenForo ignores it and keeps the first job, with the first job's data.
- **In a later request**, it replaces the waiting job. The data is overwritten, so a job that was half done starts again. If that job is running at that moment, your new data can be lost.

Use a key when running the work once covers every request for it, such as a rebuild. Don't use one key for jobs with different data, such as one email per member, because all but one would be lost. Put the ID in the key, or leave the key out.

XenForo runs all [cron entries](../../guides/jobs-and-commands/add-a-cron-entry.md) from one job, with the key `cron`. A slow cron entry holds up the others, so have it add a job for the real work.

## Failures and interruptions

What happens after an exception depends on the kind of job:

- **Automatic job**: XenForo records the error in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md) and deletes the job, unless its class says when to try again. In [debug mode](../add-ons/debugging.md), it keeps a copy of each deleted job in the `xf_failed_job` table.
- **Manual job**: the administrator sees the error, and the job stays in the queue.

Before it runs a job, XenForo moves the due time 15 minutes ahead. This stops two processes from running the same job at once. It also means that if PHP is killed partway, the job becomes due again after 15 minutes, with the data from its last saved run. Write each job so that repeating some of its work does no harm.

No jobs run through `job.php` or `xf:run-jobs` while XenForo's files and database are at different versions. They wait until the upgrade is finished.

## Related

- [Create a job](../../guides/jobs-and-commands/create-a-job.md)
- [Add a rebuild job](../../guides/jobs-and-commands/add-a-rebuild-job.md)
- [Background jobs and the job queue](../../../manual/concepts/system/background-jobs.md): what administrators see
- [Run outstanding jobs](../../../manual/running/system/logs-and-maintenance/run-outstanding-jobs.md)
- [xf commands](../../../manual/reference/commands/xf.md): the options of `xf:run-jobs`
