---
title: Performance settings in config.php
description: Adjust response compression, CSS loading, Cloudflare Rocket Loader, job run time, activity records and the "unavailable" status code.
type: reference
covers:
  - config:XF:enablegzip
  - config:XF:enablecontentlength
  - config:XF:enablecsssplitting
  - config:XF:disablerocketloader
  - config:XF:serviceunavailablecode
  - config:XF:jobmaxruntime
  - config:XF:sessionactivityexpiration
  - config:XF:sessionactivityoptimized
replaces: []
verified: "2.3.15@0d08fab"
sidebar_label: Performance
sidebar_position: 11
---

:::note[XenForo Cloud]
This page is for self-hosted boards. If your board is on XenForo Cloud, you can skip it.
:::

These settings control how XenForo sends pages to browsers, and how it handles background work and activity records. The defaults suit most boards. Change one to fix a particular problem, such as pages that arrive cut off, rather than to make the board faster. They go in `src/config.php`, a file on your server. To change one, add a line for it, such as `$config['enableGzip'] = false;`. See [Edit config.php](./edit-config-php.md).

If your board is slow, start with [The board is slow](../../troubleshooting/errors/board-is-slow.md), or [set up a cache](../server/set-up-a-cache.md).

## Sending pages

Change these if your web server, or a service between it and your visitors, changes pages on the way.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableGzip']` | `true` | Compresses pages and CSS before sending them, for browsers that support it. Set it to `false` if your web server already compresses them and the two conflict. |
| `$config['enableContentLength']` | `true` | Tells the browser how long each response is, in the `Content-Length` header. Set it to `false` if something changes the response after XenForo sends it. The length is then wrong, and pages can be cut off or fail to finish loading. |
| `$config['serviceUnavailableCode']` | `503` | The HTTP status code sent with messages that say something is unavailable for now. |

The code `503` tells search engines and other software that the problem is temporary. XenForo sends it when, for example:

- the board is [closed](../../running/system/logs-and-maintenance/close-the-board.md) or being upgraded
- the REST API is turned off
- too many guests are searching at once

Change it only if your host or another service replaces XenForo's message with its own error page when it sees a `503`.

## Loading CSS and scripts

CSS controls how your board looks, and scripts (JavaScript) control how it responds. For both settings, `null` lets XenForo decide.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['enableCssSplitting']` | `null` | `true` loads CSS as several small files, so a browser can reuse the ones it already has. `false` combines them into one request. `null` uses separate files when your server says the connection is HTTP/2 or later, which can load many files at once. |
| `$config['disableRocketLoader']` | `null` | `true` marks XenForo's scripts so that Cloudflare's Rocket Loader leaves them alone. `false` doesn't mark them. `null` marks them when the request reaches your server from one of Cloudflare's addresses. |

Rocket Loader is a Cloudflare feature that delays scripts, which can stop parts of XenForo from working. If you use Cloudflare and your web server is set up to replace Cloudflare's address with the visitor's, XenForo can't detect Cloudflare. In that case, set `disableRocketLoader` to `true`.

## Background jobs

XenForo does slow work in [background jobs](../../concepts/system/background-jobs.md), a few seconds at a time.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['jobMaxRunTime']` | `8` | How many seconds XenForo works on one batch of jobs before it stops and saves its progress. The next batch carries on from there. |

Lower it if your server stops requests before a batch finishes, but not below 2. A step that has already started can run past the limit. The [`xf:run-jobs` command](../../reference/commands/xf.md) runs batch after batch. An option of the command, not this setting, limits its total time.

## Activity records

XenForo keeps one record for each member and guest on the board, saying which page they last viewed and when. The [list of who is online](../../using/profiles/whos-online.md) comes from these records.

| Setting | Default | What it does |
| --- | --- | --- |
| `$config['sessionActivityExpiration']` | `3600` | How many seconds a record is kept after the person's last page view. XenForo deletes older ones once an hour. `0` keeps them forever. |
| `$config['sessionActivityOptimized']` | `true` | Avoids a problem in MySQL where visitors' page views wait for each other when they save these records. |

Keep `sessionActivityExpiration` longer than the **Online status timeout** option, which decides how long someone counts as online: 15 minutes (900 seconds) by default. Otherwise, people can drop off the list early. The option is in [User options](../../reference/options/user.md), at **Setup > Options > User options**, and is hidden until you [show advanced options](../../running/system/admin-control-panel/show-advanced-options.md).

Leave `sessionActivityOptimized` on. With `false`, XenForo replaces the whole record at every page view.

## Related

- [Scheduled jobs aren't running](../../troubleshooting/errors/jobs-not-running.md)
- [Cache settings in config.php](./cache.md)
- [System and performance options](../../reference/options/system-and-performance.md): the settings you can change in the admin control panel
- [The config.php file](./index.md): the other groups of settings
