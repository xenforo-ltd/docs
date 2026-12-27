---
title: Statistics and metrics options
description: The options under Setup > Options > Statistics and metrics, with what each one controls.
type: reference
covers:
  - option:XF:collectServerStats
replaces: []
verified: ""
sidebar_position: 23
---

These [options](../../concepts/board/options.md) are in the **Statistics and metrics** group. Administrators change them in the admin control panel at **Setup > Options > Statistics and metrics**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Send anonymous usage statistics {#collectServerStats}

XenForo would like to collect some anonymous statistics including information about PHP, MySQL and your XenForo installation.

If enabled, any data collected will be stored anonymously and will not include any user data.

- **Option ID:** `collectServerStats`
- **Type:** Its own control, saved as several values
- **Default:** Off; `configured`: `0`; `last_sent`: `0`

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Google Analytics web property ID](./search-engine-optimization.md#googleAnalyticsWebPropertyId)
- [Anonymize IP addresses for Google Analytics](./search-engine-optimization.md#googleAnalyticsAnonymize)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
