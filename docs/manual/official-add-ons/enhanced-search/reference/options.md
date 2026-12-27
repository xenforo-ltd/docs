---
title: Enhanced Search options
description: The Enhanced Search add-on's options, with what each one controls.
type: reference
covers:
  - option:XFES:xfesConfig
  - option:XFES:xfesEnabled
  - option:XFES:xfesRecencyRelevance
  - option:XFES:xfesSimilarThreads
  - option:XFES:xfesSimilarThreadsExcludedForums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

XenForo Enhanced Search keeps its settings in these [options](../../../concepts/board/options.md). Administrators change them in the admin control panel at **Setup > Enhanced search**. They're also in the list of options, at **Setup > Options > Debug options**, but only in [debug mode](../../../../devs/concepts/add-ons/debugging.md) and with advanced options shown, and you can change only **Enhanced search enabled** there.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Enhanced search enabled {#xfesEnabled}

- **Option ID:** `xfesEnabled`
- **Type:** On or off
- **Default:** Off
- **Shown in Setup > Options:** only in [debug mode](../../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn Enhanced Search on or off](../setup/turn-enhanced-search-on-or-off.md), [Search by relevance](../tuning/search-by-relevance.md), [XenForo Enhanced Search](../index.md)

## Enhanced search config {#xfesConfig}

Please edit this via the "Enhanced search" section.

- **Option ID:** `xfesConfig`
- **Type:** Can't be changed in the list of options
- **Shown in Setup > Options:** only in [debug mode](../../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Elasticsearch requirements](../setup/elasticsearch-requirements.md), [The Elasticsearch index](../tuning/elasticsearch-index.md), [Connect XenForo to Elasticsearch](../setup/connect-to-elasticsearch.md)

## Enhanced search recency relevance {#xfesRecencyRelevance}

Please edit this via the "Enhanced search" section.

- **Option ID:** `xfesRecencyRelevance`
- **Type:** Can't be changed in the list of options
- **Default:** On
- **Shown in Setup > Options:** only in [debug mode](../../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Favor newer content in search results](../tuning/favor-newer-content.md)

## Enhanced search similar threads {#xfesSimilarThreads}

Please edit this via the "Enhanced search" section.

- **Option ID:** `xfesSimilarThreads`
- **Type:** Can't be changed in the list of options
- **Shown in Setup > Options:** only in [debug mode](../../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Check similar threads before posting](../similar-threads/check-similar-threads-before-posting.md), [Configure similar threads](../similar-threads/configure-similar-threads.md), [Similar threads](../similar-threads/index.md)

## Enhanced search similar threads excluded forums {#xfesSimilarThreadsExcludedForums}

Please edit this via the "Enhanced search" section.

- **Option ID:** `xfesSimilarThreadsExcludedForums`
- **Type:** Can't be changed in the list of options
- **Shown in Setup > Options:** only in [debug mode](../../../../devs/concepts/add-ons/debugging.md), when [advanced options](../../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn off similar threads in some forums](../similar-threads/exclude-forums-from-similar-threads.md)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Connect XenForo to Elasticsearch](../setup/connect-to-elasticsearch.md)
- [XenForo Enhanced Search](../index.md)
- [Elasticsearch requirements](../setup/elasticsearch-requirements.md)
- [Turn Enhanced Search on or off](../setup/turn-enhanced-search-on-or-off.md)
- [The Elasticsearch index](../tuning/elasticsearch-index.md)
- [Options](../../../concepts/board/options.md)
- [Change an option](../../../running/system/admin-control-panel/change-an-option.md)
- [Enhanced Search reference](./index.md)
