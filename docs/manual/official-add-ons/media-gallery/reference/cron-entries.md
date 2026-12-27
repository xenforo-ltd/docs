---
title: Media Gallery cron entries
description: The cron entries the Media Gallery add-on adds, and when each one runs.
type: reference
covers:
  - cron:XFMG:xfmgCacheStats
  - cron:XFMG:xfmgCleanUpDaily
  - cron:XFMG:xfmgCleanUpHourly
  - cron:XFMG:xfmgGenerateRandomAlbum
  - cron:XFMG:xfmgGenerateRandomMedia
  - cron:XFMG:xfmgViews
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

[Cron entries](../../../concepts/system/cron-entries.md) are the jobs XenForo runs on a schedule. These are the ones the XenForo Media Gallery add-on adds, with the schedule each one starts with. Administrators find them in the admin control panel at **Tools > Cron entries**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Cron entry | When it runs | Cron entry ID |
| --- | --- | --- |
| XFMG: Cache gallery statistics | Every 30 minutes, starting at 10 minutes past the hour | `xfmgCacheStats` |
| XFMG: Daily clean up | Every day at 02:50 UTC | `xfmgCleanUpDaily` |
| XFMG: Hourly clean up | Every hour, on the hour | `xfmgCleanUpHourly` |
| XFMG: Generate random album cache | Every 30 minutes, starting at 12 minutes past the hour | `xfmgGenerateRandomAlbum` |
| XFMG: Generate random media cache | Every 30 minutes, starting at 22 minutes past the hour | `xfmgGenerateRandomMedia` |
| XFMG: Update view counters | Every 15 minutes, starting on the hour | `xfmgViews` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [How cron entries run](../../../concepts/system/cron-entries.md)
- [Media Gallery reference](./index.md)
