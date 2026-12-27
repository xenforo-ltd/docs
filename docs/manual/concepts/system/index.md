---
title: How the board runs
description: "What happens behind the board's pages: jobs, cron entries, caching, search, email, file storage, logs and the API."
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A [board](../board/index.md) does a lot of work that its members never see. It sends email, runs scheduled tasks, keeps copies of data ready so that pages load quickly, and records what goes wrong. The pages here explain that work to administrators. You don't need to read them to run a board day to day, but they help when something is late, out of date or missing, or when you're choosing settings for your server.

## Work done in the background

Long and scheduled tasks don't run while a member waits for a page. XenForo puts them in a queue and works through it separately.

- [Background jobs and the job queue](./background-jobs.md): how long tasks run in small steps, and what sets them off
- [How cron entries run](./cron-entries.md): tasks that run on a schedule, such as ending bans and rebuilding the sitemap

## Stored copies of data

XenForo keeps some data in a second form that's quicker to use. When a page shows an old count, or a search misses a thread, one of these copies may need rebuilding.

- [Caching](./caching.md): what XenForo caches, and which rebuild fixes what
- [Search and the search index](./search.md): how members' searches find content

## Email

- [How XenForo sends email](./email.md)
- [Email bounce and unsubscribe handling](./email-bounces.md): what happens when an address stops working, or a member asks for no more email

## Files and outside content

- [Attachments and file storage](./attachments-and-file-storage.md): where uploaded files are kept
- [The image and link proxy](./image-and-link-proxy.md): how images and links from other websites can pass through your board

## Records and connections

- [Logs](./logs.md): where XenForo records errors and what people did
- [Connect other systems to the board](../../running/communication-and-seo/integrations/index.md): the REST API, which lets other software read and change the board's data, and other ways to connect

## Related

- [Check logs and maintain the board](../../running/system/logs-and-maintenance/index.md): the maintenance tasks themselves
- [Server setup](../../installing/server/index.md): for self-hosted boards, the server cron job and cache
- [Error messages and server problems](../../troubleshooting/errors/index.md)
