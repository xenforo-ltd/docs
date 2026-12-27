---
title: Cron entries
description: The cron entries XenForo includes, and when each one runs.
type: reference
covers:
  - cron:XF:activitySummaryEmail
  - cron:XF:cleanUpDaily
  - cron:XF:cleanUpHourly
  - cron:XF:dailyStats
  - cron:XF:deleteExpiredBans
  - cron:XF:downgradeExpired
  - cron:XF:emailBounce
  - cron:XF:emailUnsubscribe
  - cron:XF:expireTempUserChanges
  - cron:XF:feeder
  - cron:XF:fileCheck
  - cron:XF:forumStatistics
  - cron:XF:memberStatsCache
  - cron:XF:rebuildSearchForumCache
  - cron:XF:sitemap
  - cron:XF:trophy
  - cron:XF:userGroupPromotions
  - cron:XF:views
  - cron:XF:warningExpiry
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

[Cron entries](../concepts/system/cron-entries.md) are the jobs XenForo runs on a schedule. These are the ones XenForo includes, with the schedule each one starts with. Administrators find them in the admin control panel at **Tools > Cron entries**.

:::note[XenForo Cloud]
On XenForo Cloud, **Send activity summary email** runs at a time of day set for your board.
:::

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Cron entry | When it runs | Cron entry ID | Read more |
| --- | --- | --- | --- |
| Send activity summary email | Every day at 14:20 UTC | `activitySummaryEmail` | [Set up the activity summary email](../running/communication-and-seo/communication/set-up-the-activity-summary-email.md) |
| Daily clean up | Every day at 03:00 UTC | `cleanUpDaily` | [How cron entries run](../concepts/system/cron-entries.md) |
| Hourly clean up | Every hour, at 10 minutes past the hour | `cleanUpHourly` | [How cron entries run](../concepts/system/cron-entries.md) |
| Record daily statistics | Every day at 00:30 UTC | `dailyStats` | [Rebuild daily statistics](../running/system/logs-and-maintenance/rebuild-daily-statistics.md) |
| Delete expired bans | Every hour, at 45 minutes past the hour | `deleteExpiredBans` | [Ban a member in the control panel](../running/spam-and-safety/bans-and-warnings/ban-a-member.md), [Ban, discourage and warn members](../running/spam-and-safety/bans-and-warnings/index.md) |
| Downgrade expired user upgrades | Every hour, at 50 minutes past the hour | `downgradeExpired` | [Create a user upgrade](../running/members/user-upgrades/create-a-user-upgrade.md), [User upgrades and payments](../concepts/members/user-upgrades-and-payments.md) |
| Process email bounces | Every 30 minutes, starting at 23 minutes past the hour | `emailBounce` | [Email bounce and unsubscribe handling](../concepts/system/email-bounces.md), [Handle bounced and unsubscribe emails](../installing/email/handle-bounced-email.md) |
| Process email unsubscribe requests | Every 30 minutes, starting at 13 minutes past the hour | `emailUnsubscribe` | [Email bounce and unsubscribe handling](../concepts/system/email-bounces.md), [Handle bounced and unsubscribe emails](../installing/email/handle-bounced-email.md) |
| Expire temporary user changes | Every hour, at 42 minutes past the hour | `expireTempUserChanges` | |
| Feeder | Every 10 minutes, starting at 2 minutes past the hour | `feeder` | [Import an RSS feed into a forum](../running/forums-and-content/nodes/import-an-rss-feed.md) |
| Perform file health check | Every day at 00:10 UTC | `fileCheck` | [Run a file health check](../installing/maintenance/check-file-health.md) |
| Rebuild forum statistics | Every 10 minutes, starting at 3 minutes past the hour | `forumStatistics` | |
| Rebuild member stats cache | Every 10 minutes, starting on the hour | `memberStatsCache` | [Create a member statistic](../running/members/profiles-and-trophies/create-a-member-statistic.md) |
| Rebuild expired search forum caches | Every 15 minutes, starting on the hour | `rebuildSearchForumCache` | [Create a search forum](../running/forums-and-content/nodes/create-a-search-forum.md) |
| Rebuild sitemap | Monday, Wednesday and Friday at 05:37 UTC | `sitemap` | [Set up the XML sitemap](../running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md) |
| Update user trophies | Every hour, at 40 minutes past the hour | `trophy` | [Create a trophy](../running/members/profiles-and-trophies/create-a-trophy.md), [Trophies and trophy points](../concepts/members/trophies.md) |
| User group promotions | Every hour, at 20 minutes past the hour | `userGroupPromotions` | [User group promotions](../concepts/groups-and-permissions/user-group-promotions.md), [Promote members automatically](../running/members/groups-and-permissions/promote-members-automatically.md) |
| Update view counters | Every 15 minutes, starting on the hour | `views` | |
| Handle expired warnings | Every hour, at 55 minutes past the hour | `warningExpiry` | [Warnings](../moderating/warnings/index.md), [Create a warning type](../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Handle bounced and unsubscribe emails](../installing/email/handle-bounced-email.md)
- [How cron entries run](../concepts/system/cron-entries.md)
- [Email bounce and unsubscribe handling](../concepts/system/email-bounces.md)
- [Run a file health check](../installing/maintenance/check-file-health.md)
- [Create a search forum](../running/forums-and-content/nodes/create-a-search-forum.md)
- [Import an RSS feed into a forum](../running/forums-and-content/nodes/import-an-rss-feed.md)
- [Reference](./index.md)
