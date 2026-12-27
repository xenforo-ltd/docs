---
title: Check logs and maintain the board
description: Read the logs and statistics, close the board, rebuild stored data, manage scheduled work and test the server.
type: explanation
covers: []
replaces:
  - /manual/maintenance
  - /manual/maintenance/tests
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo records what goes wrong on your [board](../../../concepts/board/index.md) and what staff change, and it has tools to correct counts, run waiting work and test connections. These pages are for administrators. Use them to find out what happened, or to put something right.

Most of these pages are in the [admin control panel](../admin-control-panel/index.md) under **Logs** or **Tools**. You see only the parts your [admin permissions](../../../concepts/groups-and-permissions/administrators.md) allow, and each page here names the one it needs. [Logs](../../../concepts/system/logs.md) explains what every log records and how long it's kept.

## Find out what went wrong

- [Review the server error log](./review-server-error-log.md): start here when a page shows an error
- [Search the logs](./search-the-logs.md): look for a word in several logs at once
- [View the email bounce log](./view-the-email-bounce-log.md): emails that couldn't be delivered
- [View the oEmbed log](./view-the-oembed-log.md): requests for embedded media, such as videos

## See who changed something

- [View the admin log](./view-the-admin-log.md): what administrators did in the admin control panel
- [View the moderator log](./view-the-moderator-log.md): what [moderators](../../../moderating/concepts/moderators.md) did to posts and members
- [View the user change log](./view-the-user-change-log.md): changes to members' accounts, with the old and new values
- [View the username change log](./view-the-username-change-log.md): changes of username, and how to hide one

Logs about one subject are with that subject: [spam](../../spam-and-safety/spam/index.md), [cookie consent](../../spam-and-safety/terms-and-privacy/view-the-cookie-consent-log.md), [payments](../../members/user-upgrades/look-up-a-payment.md), the [sitemap](../../communication-and-seo/search-engines/view-the-sitemap-log.md), and the [image and link proxy](../board-settings/view-the-image-and-link-proxy-logs.md).

## See how busy the board is

- [View board statistics](./view-board-statistics.md): charts of registrations, posts and other activity
- [Rebuild daily statistics](./rebuild-daily-statistics.md): fill in or correct those charts

## Close the board while you work

- [Close the board for maintenance](./close-the-board.md): keep members out and show them a message

## Correct counts and other stored data

XenForo stores results that take time to work out, such as message counts. A rebuild works them out again. You might need one after an import, or when a number looks wrong.

- [Rebuild caches and counters](./rebuild-caches.md)
- [Rebuild the search index](./rebuild-the-search-index.md): when search misses content that exists
- [Rebuild master data](./rebuild-master-data.md): restore XenForo's own [templates](../../../concepts/styles-and-languages/templates.md), [phrases](../../../concepts/styles-and-languages/phrases.md) and option definitions

## Manage work that runs in the background

XenForo does some work on a schedule, through [cron entries](../../../concepts/system/cron-entries.md), and splits long tasks into [background jobs](../../../concepts/system/background-jobs.md).

- [Manage cron entries](./manage-cron-entries.md): run, change or turn off a scheduled task
- [Run outstanding jobs](./run-outstanding-jobs.md): continue jobs that are waiting

## Test the server and its connections

- [View PHP information](./view-php-information.md): the server's PHP version and settings
- [Test the image proxy](./test-image-proxy.md): whether your server can fetch an image from another site
- [Test URL unfurling](./test-url-unfurling.md): what XenForo reads from a link to make a preview
- [Test outbound email](../../../installing/email/test-outbound-email.md)
- [Run a file health check](../../../installing/maintenance/check-file-health.md): find missing or changed files
- [Check for upgrades](../../../installing/upgrade/check-for-upgrades.md)

## Related

- [Troubleshooting](../../../troubleshooting/index.md): start from the problem you see
- [Back up your board](../../../installing/back-up-and-move/back-up.md)
- [How the board runs](../../../concepts/system/index.md)
