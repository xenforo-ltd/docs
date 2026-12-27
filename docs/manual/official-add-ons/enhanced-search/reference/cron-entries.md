---
title: Enhanced Search cron entries
description: The cron entries the Enhanced Search add-on adds, and when each one runs.
type: reference
covers:
  - cron:XFES:xfesReindex
  - cron:XFES:xfesSimilarThreads
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

[Cron entries](../../../concepts/system/cron-entries.md) are the jobs XenForo runs on a schedule. These are the ones the XenForo Enhanced Search add-on adds, with the schedule each one starts with. Administrators find them in the admin control panel at **Tools > Cron entries**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

| Cron entry | When it runs | Cron entry ID | Read more |
| --- | --- | --- | --- |
| XFES: Reindex | Every 10 minutes, starting at 5 minutes past the hour | `xfesReindex` | [Build the Elasticsearch index](../setup/build-the-search-index.md), [The Elasticsearch index](../tuning/elasticsearch-index.md) |
| XFES: Update similar threads caches | Every hour, on the hour | `xfesSimilarThreads` | [Similar threads](../similar-threads/index.md) |

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Build the Elasticsearch index](../setup/build-the-search-index.md)
- [The Elasticsearch index](../tuning/elasticsearch-index.md)
- [Similar threads](../similar-threads/index.md)
- [How cron entries run](../../../concepts/system/cron-entries.md)
- [Enhanced Search reference](./index.md)
