---
title: Resource Manager cron entries
description: The cron entries the Resource Manager add-on adds, and when each one runs.
type: reference
covers:
  - cron:XFRM:xfrmCacheStats
  - cron:XFRM:xfrmViews
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Cron entries](../../../concepts/system/cron-entries.md) are the jobs XenForo runs on a schedule. These are the ones the XenForo Resource Manager add-on adds, with the schedule each one starts with. Administrators find them in the admin control panel at **Tools > Cron entries**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Cron entry | When it runs | Cron entry ID |
| --- | --- | --- |
| XFRM: Cache resource manager statistics | Every 30 minutes, starting at 10 minutes past the hour | `xfrmCacheStats` |
| XFRM: Update view counters | Every 15 minutes, starting at 2 minutes past the hour | `xfrmViews` |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [How cron entries run](../../../concepts/system/cron-entries.md)
- [Resource Manager reference](./index.md)
