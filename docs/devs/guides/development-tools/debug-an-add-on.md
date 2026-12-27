---
title: Debug an add-on
description: Find out why an add-on misbehaves with debug mode, the server error log and dumping variables.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

When an [add-on](../../../manual/concepts/board/add-ons.md) shows an error, does the wrong thing or does nothing at all, these steps help you find out why. They're for add-on developers working on a development board. [Debug mode and error logging](../../concepts/add-ons/debugging.md) explains how XenForo handles errors.

## Before you start

- Work on a development board, not a live one. Debug mode shows error details, file names and database queries to every visitor.
- To read the server error log, you need the **View logs** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Turn on debug mode

If [development mode](../../concepts/add-ons/development-mode.md) is on, so is debug mode, and you can skip this step.

1. Add this line to `src/config.php` (see [Edit config.php](../../../manual/installing/config/edit-config-php.md)):

   ```php
   $config['debug'] = true;
   ```

### Read the error

1. Repeat what went wrong. In debug mode, the page shows the error, its file and line, and the calls that led to it. PHP notices and deprecation warnings in your code stop the page too, so you can fix them before your users meet them.
2. If the page loads but part of it is missing, look for a **Template errors** box at the top of the page.
3. If nothing shows, go to **Logs > Errors > Server error log** in the admin control panel. Errors from [jobs](../../concepts/data/job-queue.md), [cron entries](../../../manual/concepts/system/cron-entries.md) and commands are recorded there. See [Review the server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md).

### Check which code ran

In debug mode, the bottom of each page shows its width, database queries, time and memory use.

- **To see which code made the page**, point to the cog icon. It gives the [controller and action](../../concepts/architecture/routing.md) and the [template](../../../manual/concepts/styles-and-languages/templates.md).
- **To see the queries**, select the time. You get each query with its values, how long it took, its `EXPLAIN` output and the calls that led to it. You can also add `_debug=1` to the page's address.

If your controller, [class extension](../../concepts/architecture/class-extensions.md) or [listener](../../concepts/architecture/code-events.md) isn't used at all, check that the add-on is enabled, and that [`$config['enableListeners']`](../../../manual/installing/config/add-ons-and-upgrades.md) isn't `false`.

### See what a variable holds

| Code | Where the value appears |
| --- | --- |
| `\XF::dump($var);` | At the top of the page, in a view you can expand and collapse |
| `\XF::dumpSimple($var);` | At the top of the page, as plain text |
| `\XF::dumpToFile($var, 'demo');` | Added to `demo.log` in `internal_data/temp` |
| `{{ dump($var) }}` | In a template, where you put it. `dump_simple()` works too |

Use `\XF::dumpToFile()` for jobs and for AJAX requests, where extra output would break the response.

To write to the server error log instead, use `\XF::logError('Your message')`, or `\XF::logException($e)` for an exception you caught.

To stop at a line and step through the code, use a debugger such as [Xdebug](https://xdebug.org/docs/step_debug).

### Find out why a job fails

XenForo logs an error in a job and carries on, so you may not notice it. To make it throw the error instead, add this to `src/config.php`, then [run the job from the command line](../jobs-and-commands/create-a-job.md):

```php
$config['development']['throwJobErrors'] = true;
```

The job stays in the queue, so you can fix the code and run it again.

## Check that it worked

After you fix the fault, repeat what went wrong. The page should work, with no new entry in the server error log.

## Undo the change

Remove your `dump` calls, and the lines you added to `src/config.php`. A dump left in a release shows its output to everyone who uses the add-on.

## Related

- [Development settings in config.php](./config-settings.md)
- [Set up IDE helpers](./set-up-ide-helpers.md): find mistakes before you run the code
- [An add-on has broken the board](../../../manual/troubleshooting/add-ons/add-on-broke-the-board.md): when you can't open the admin control panel
