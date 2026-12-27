---
title: Debug mode and error logging
description: How debug mode shows query and timing information, and how errors are logged to the server error log.
type: explanation
covers:
  - concept:XF:debugging
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Debug mode is a setting in `src/config.php` that makes XenForo show what it normally hides: the full details of errors, and the queries, time and memory each page used. Error logging is separate and always on. XenForo records errors in its server error log, whichever mode the board is in. As an add-on developer, you use the first while you build an [add-on](../../../manual/concepts/board/add-ons.md), and the second to find out what went wrong on a live board. For the steps, see [Debug an add-on](../../guides/development-tools/debug-an-add-on.md).

## What debug mode shows

[Development mode](./development-mode.md) turns debug mode on. You can also turn it on alone, by adding `$config['debug'] = true;` to `src/config.php`.

:::note[XenForo Cloud]
On XenForo Cloud, you can't turn on debug mode this way, because you can't edit `config.php`.
:::

- **At the bottom of each page**: the page's width, the number of database queries, the time and the memory used. A cog icon shows which [controller](../architecture/request-lifecycle.md), action and template made the page.
- **When you select the time**: every query, with the code that ran it and, for a `SELECT`, its execution plan. It also lists the files PHP loaded. This is where you find a query that runs once for each row of a list.
- **In AJAX responses**: the number of queries, the time and the memory, in a `debug` entry in the JSON and an `X-XF-Debug-Stats` header.
- **In the admin control panel**: an extra option group, **Debug options**, under **Setup > Options**.

Debug mode applies to everyone, including guests. Keep it off on a live board.

## How XenForo handles PHP errors

XenForo turns PHP errors into exceptions, so a warning in your PHP code stops the page, even on a live board. On PHP 8, reading an array key that doesn't exist is a warning. Milder kinds are treated differently:

| Kind of error in your code | Debug mode off | Debug mode on |
| --- | --- | --- |
| Warning or uncaught exception | Stops the page, logged | Stops the page, logged |
| Notice | Logged, the page continues | Stops the page, logged |
| Deprecation that PHP raises | Ignored | Ignored |
| Deprecation that code raises with `trigger_error()` | Ignored | Stops the page, logged |

Test with debug mode on, and you find problems that a live board would only log.

[Templates](../../../manual/concepts/styles-and-languages/templates.md) are more forgiving. A notice, or a missing array key, is ignored. Other warnings are logged with "Template error:" in front, and the rest of the page still appears. In debug mode, a **Template errors** box at the top of the page lists them.

## What visitors see

When an exception isn't caught, XenForo undoes any open database transaction, logs the error and shows an error page. With debug mode off, members and guests see only a short message, such as "A server error occurred. Please try again later." Administrators see the exception, its file and line, and the calls that led to it. In debug mode, everyone does.

Two kinds of exception are messages, not faults. Throw `XF\PrintableException` to show its text to the visitor, such as "Enter a title". The exceptions that a controller throws to return an error or a redirect work in the same way. XenForo doesn't log either.

## What's logged, and what isn't

Each entry in **Logs > Errors > Server error log** has the exception, its file and line, the calls that led to it, the member, and the page address with the submitted data. XenForo also logs errors from [jobs](../data/job-queue.md) and commands, which have no page to show them on.

Some failures leave no entry:

- **Errors you catch yourself.** Call `\XF::logException($e)` if you handle an exception but want a record of it. `\XF::logError('Your message')` logs a message without an exception.
- **Errors while XenForo waits for an upgrade, or while an add-on action is unfinished.** Pages often fail then for that reason alone. Errors in your Setup steps are logged.
- **Errors when the database can't be reached**, because the log is kept there.

A job that fails is logged, then tried again or dropped, depending on the job. In debug mode, XenForo keeps a dropped job in the `xf_failed_job` table, with its data and the exception.

## Dumping variables

To see a value while you work, use `\XF::dump($var)`, or `{{ dump($var) }}` in a template. These work whether debug mode is on or not, so a call you forget to remove shows its output to everyone. [Debug an add-on](../../guides/development-tools/debug-an-add-on.md) lists the variants, including one that writes to a file.

## Related

- [Development settings in config.php](../../guides/development-tools/config-settings.md)
- [Review the server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md)
- [An add-on has broken the board](../../../manual/troubleshooting/add-ons/add-on-broke-the-board.md)
- [The request lifecycle](../architecture/request-lifecycle.md)
