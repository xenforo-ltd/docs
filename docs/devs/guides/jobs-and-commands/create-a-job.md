---
title: Create a job
description: Write a job class that does work in time-limited batches, and enqueue it, optionally as a unique or manual job.
type: how-to
covers:
  - extension-point:XF:job
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A job is a class that does work outside the page request that asked for it, a few seconds at a time, until the work is finished. As an add-on developer, write one for anything that could take longer than a page should, such as changing thousands of records, or that has to happen later. [The job queue](../../concepts/data/job-queue.md) explains what runs jobs, and when.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md).
- [Create an add-on](../add-ons/create-an-add-on.md). The example uses the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [a finder](../data/create-a-finder.md): see [Entities, finders and repositories](../../concepts/data/entities-finders-repositories.md). The example uses `Demo\Example:Item` and `ItemFinder` from those guides.

## Steps

This job hides every item posted before a given date, by setting its state to `deleted`.

### Write the job class

1. Generate the class. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:job Demo/Example:ItemExpiry
   ```

2. Replace the contents of `Job/ItemExpiry.php` in your add-on:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Job;

   use Demo\Example\Finder\ItemFinder;
   use XF\Job\AbstractJob;
   use XF\Job\JobResult;
   use XF\Timer;

   class ItemExpiry extends AbstractJob
   {
       protected $defaultData = [
           'start' => 0,
           'batch' => 100,
           'cutoff' => 0,
       ];

       public function run($maxRunTime): JobResult
       {
           $timer = new Timer($maxRunTime);

           $items = $this->app->finder(ItemFinder::class)
               ->where('item_id', '>', $this->data['start'])
               ->where('item_state', 'visible')
               ->where('item_date', '<', $this->data['cutoff'])
               ->order('item_id')
               ->limit($this->data['batch'])
               ->fetch();
           if (!$items->count())
           {
               return $this->complete();
           }

           $done = 0;
           foreach ($items AS $itemId => $item)
           {
               $this->data['start'] = $itemId;

               $item->item_state = 'deleted';
               $item->save();

               $done++;

               if ($timer->limitExceeded())
               {
                   break;
               }
           }

           $this->data['batch'] = $this->calculateOptimalBatch(
               $this->data['batch'],
               $done,
               $timer->start(),
               $maxRunTime,
               1000
           );

           return $this->resume();
       }

       public function getStatusMessage(): string
       {
           return sprintf('%s... (%s)', \XF::phrase('processing'), $this->data['start']);
       }

       public function canCancel(): bool
       {
           return true;
       }

       public function canTriggerByChoice(): bool
       {
           return false;
       }
   }
   ```

XenForo calls `run()` again and again until it returns `complete()`:

- `$this->data` holds what the job was given, on top of `$defaultData`. `resume()` saves it for the next run, so keep your position in it.
- `$maxRunTime` is the number of seconds that this run may take, normally up to 8. XenForo doesn't stop a job that takes longer, so check the time after each item.
- `calculateOptimalBatch()` works out how many items fit in the time. The last argument is the most it can return.

The other methods are for the admin control panel. `getStatusMessage()` is the text shown while the job runs there, and `canCancel()` decides whether there's a **Cancel** button. `canTriggerByChoice()` decides whether the job can be started from the **Rebuild caches** page: see [Add a rebuild job](./add-a-rebuild-job.md).

### Enqueue the job

To enqueue a job is to add it to the queue. Call the job manager from your own code, such as a service, a [cron entry](./add-a-cron-entry.md) or a [command](./add-a-cli-command.md):

```php
use Demo\Example\Job\ItemExpiry;

\XF::app()->jobManager()->enqueueUnique(
    'demoExampleItemExpiry',
    ItemExpiry::class,
    ['cutoff' => \XF::$time - 365 * 86400],
    false
);
```

The third argument becomes `$this->data`. Pass IDs and other plain values. XenForo stores the array until the job runs, and an entity in it causes an error.

Choose the method by how the job should run:

| Method | What it does |
| --- | --- |
| `enqueue($class, $params, $manual = false)` | Adds a job each time you call it. |
| `enqueueUnique($key, $class, $params, $manual = true)` | Keeps one job for each key. If that job is still waiting or part of the way through, it starts again with the new data. Within one request, only the first call for a key counts. |
| `enqueueLater($key, $time, $class, $params, $manual = false)` | Waits until the Unix timestamp `$time`. The key can be `null`. |

An automatic job (`$manual` is `false`) runs in the background. A manual job runs in front of the administrator, who sees a **Processing...** page until it's done. Use one when they need the result before they carry on. Manual jobs work only in the admin control panel, in XenForo's installer and on the command line, where they run at the end of the command. Anywhere else, XenForo makes the job automatic. `enqueueUnique()` makes manual jobs unless you pass `false`.

All three methods take a priority as their last argument. The default is `100`, and when several jobs are due, those with a higher number run first.

### Don't rely on the visitor

An automatic job can run in any visitor's request or from the command line, with a guest as `\XF::visitor()`. If the job acts for a member, pass their `user_id` in the data. See [The visitor and acting as another user](../../concepts/architecture/visitor.md).

### Handle errors

If an automatic job throws an exception, XenForo records it in the server error log and removes the job from the queue. To try again instead, for example when another server doesn't answer, add `use \XF\Job\Retryable;` inside the class. The job then gets three more attempts, after 5, 10 and 20 minutes. To change that, override `calculateNextAttemptDate()`. If something fails without an exception, return `$this->attemptLaterOrComplete()`.

After an exception, a new attempt repeats the run that failed from its start, so make sure that doing an item twice is harmless.

A manual job that throws an exception shows the error and stays in the queue.

## Check that it worked

1. To have something to hide, set the `item_date` of a visible item to more than a year ago. Then run the code that enqueues the job. The `xf_job` table has a row for it, unless a visit to the board has already run it.

2. Run the automatic jobs that are due:

   ```bash
   php cmd.php xf:run-jobs
   ```

   For a manual job, add `--manual-only`. Either way, the output is:

   ```text
   All outstanding jobs have run.
   ```

3. Look at the `demo_item` table. Items older than the cutoff now have the state `deleted`.

You see the same output if an automatic job failed, or if jobs are [still waiting](../../../manual/running/system/logs-and-maintenance/run-outstanding-jobs.md) when the command stops starting work. Check the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md) too. [Debug an add-on](../development-tools/debug-an-add-on.md) shows how to make jobs throw their errors instead.

## Undo the change

To remove the waiting job, call `\XF::app()->jobManager()->cancelUniqueJob('demoExampleItemExpiry')`. Then remove the code that enqueues the job, and delete the class. Items that the job hid keep the state `deleted`. XenForo discards any other waiting job whose class is gone, and adds "Could not get runner for job" to the server error log.

## Related

- [Add a cron entry](./add-a-cron-entry.md): enqueue the job on a schedule
- [Run outstanding jobs](../../../manual/running/system/logs-and-maintenance/run-outstanding-jobs.md): what an administrator does with a job that was interrupted
- [xf-make commands](../../reference/commands/xf-make.md)
