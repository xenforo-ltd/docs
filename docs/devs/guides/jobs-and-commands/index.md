---
title: Jobs, cron entries and commands
description: Run work in the background with jobs and cron entries, and add rebuild jobs and command line commands.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Some of an [add-on's](../../../manual/concepts/board/add-ons.md) work doesn't belong in a page request, because it takes too long, has to happen on a schedule, or is started from a terminal. XenForo has a [job queue](../../concepts/data/job-queue.md) (a list of work waiting to be done), [cron entries](../../../manual/concepts/system/cron-entries.md) (scheduled tasks) and a command line tool, `cmd.php`, for that work. This section is for add-on developers: it helps you choose between them, then shows you how to add each one.

## Which one to use

| To | Add |
| --- | --- |
| Do slow work, or work that can wait, after something happens | A job |
| Do something every hour, day, week or month | A cron entry |
| Let administrators recalculate stored data, such as counts | A rebuild job |
| Let someone with server access start work from a terminal | A command |

A **job** is a class that does its work in batches of a few seconds, and saves how far it got after each one. A **rebuild job** is a job that goes through every record of one kind. A **cron entry** calls a method of yours at the times you set. A **command** is a class that adds its own name to the list that `php cmd.php` shows. XenForo Cloud has no command line, so administrators there can't run a command.

## How they work together

The job queue does the work behind most of these. XenForo runs cron entries from the queue, and all the ones that are due share one job, so a cron method with more than a little to do should enqueue (add to the queue) a job of its own. A command can enqueue a job and run it to the end. An administrator who selects **Rebuild now** on **Tools > Data maintenance > Rebuild caches** in the admin control panel enqueues a rebuild job.

Three of the guides build one example: a job hides old items in batches, a cron entry enqueues it each day, and a command runs it on demand.

## When background work runs

Queued work needs a trigger. By default, that's a visitor opening a page, so on a quiet board a job can start later than you asked for. Write jobs and cron methods so that a late start does no harm. For example, work out what's due from the current time, instead of assuming that exactly a day has passed. [The job queue](../../concepts/data/job-queue.md) explains the triggers, and how unique and manual jobs differ.

## Add background work

- [Create a job](./create-a-job.md): start here
- [Add a cron entry](./add-a-cron-entry.md)

## Add tools for administrators

- [Add a rebuild job](./add-a-rebuild-job.md)
- [Add a CLI command](./add-a-cli-command.md)

## Related

- [How cron entries run](../../../manual/concepts/system/cron-entries.md): what administrators see
- [Command line commands](../../../manual/reference/commands/index.md): the commands XenForo already has
- [Debug an add-on](../development-tools/debug-an-add-on.md): find out why a job fails
