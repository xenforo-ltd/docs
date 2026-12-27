---
title: Error messages and server problems
description: Fixes for error messages, database errors, a slow board, memory limits, file permissions, caching and stuck jobs.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

These pages help you when your [board](../../concepts/board/index.md) shows an error, runs slowly or stops doing its background work. They're for [administrators](../../concepts/groups-and-permissions/administrators.md), the people who run the board. Some fixes also need access to the server, or help from your host.

:::note[XenForo Cloud]
On XenForo Cloud, XenForo looks after the server, so you can't make the changes here that need server access. A page that needs that access says what to do instead, or that you can skip it.
:::

## The board shows an error

Start here if a page doesn't open, or a message appears in its place.

- ["Oops! We ran into some problems" appears](./unexpected-error.md): the heading above most error messages, and "An unexpected error occurred" too
- [You see a database error](./database-error.md): XenForo can't reach its database, or the database refuses a request
- [PHP runs out of memory](./out-of-memory.md): a page is blank, or a long task stops partway

## The admin control panel warns you

These warnings are on the dashboard, the first page of the [admin control panel](../../running/system/admin-control-panel/index.md). Scheduled jobs and rebuild jobs are [background jobs](../../concepts/system/background-jobs.md): slow or scheduled work that XenForo does behind the pages.

- ["Server errors have been logged" appears](./server-errors-logged.md)
- [Scheduled jobs aren't running](./jobs-not-running.md)
- [Rebuild jobs are waiting or stuck](./rebuild-jobs-waiting.md)

## The board is slow

- [The board is slow](./board-is-slow.md): work out what's slowing it down

## The server or its settings are the problem

- [A directory isn't writable](./directory-not-writable.md): XenForo can't save files
- [Cache settings cause errors](./cache-errors.md): after a change to the cache settings in `config.php`
- [Command line tools refuse to run](./command-line-wrong-user.md)
- [Emoji can't be saved](./emoji-not-saving.md)

## Related

- [Troubleshooting](../index.md): problems with logging in, email, add-ons and other features
- [Review the server error log](../../running/system/logs-and-maintenance/review-server-error-log.md): where XenForo records the details of an error
- [Get help with XenForo](../../get-started/get-help.md)
