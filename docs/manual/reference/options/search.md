---
title: Search options
description: The options under Setup > Options > Search options, with what each one controls.
type: reference
covers:
  - option:XF:maximumSearchResults
  - option:XF:searchMinWordLength
  - option:XF:searchResultsPerPage
  - option:XF:searchSuggestions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 20
---

These [options](../../concepts/board/options.md) are in the **Search options** group. Administrators change them in the admin control panel at **Setup > Options > Search options**.

<!-- generated:start -->

<!-- Written by `pnpm generate:reference-pages`. Don't edit this part by hand. -->

<!-- lint disable prose maximum-heading-length -->

## Search results per page {#searchResultsPerPage}

- **Option ID:** `searchResultsPerPage`
- **Type:** A whole number, 5 or more
- **Default:** 20
- **Read more:** [Work through search results](../../using/finding-content/search-results.md)

## Maximum number of search/find new results {#maximumSearchResults}

This number reflects the maximum number of search or find new results that will be found, before permissions are taken into account. Setting this too high may cause performance problems.

- **Option ID:** `maximumSearchResults`
- **Type:** A whole number, 20 or more
- **Default:** 200
- **Read more:** [Work through search results](../../using/finding-content/search-results.md), [Search and the search index](../../concepts/system/search.md)

## Search minimum word length {#searchMinWordLength}

This is the minimum length of a word that can be searched by the index. With the default search system, this should correspond with the MySQL full-text minimum word length (normally 3).

- **Option ID:** `searchMinWordLength`
- **Type:** A whole number, 1 or more, in characters
- **Default:** 3 characters
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md), [Search the board](../../using/finding-content/search-the-board.md), [Search and the search index](../../concepts/system/search.md)

## Enable search suggestions {#searchSuggestions}

If enabled, search suggestions will appear as users type. After enabling this option, you should rebuild the search index (**Tools > Data maintenance > Rebuild caches**).

**Note:** Enabling this feature requires a search source configured which supports search suggestions, such as [Enhanced search](https://xenforo.com/solutions/#xfes).

- **Option ID:** `searchSuggestions`
- **Type:** On or off
- **Default:** Off
- **Shown:** only when [advanced options](../../running/system/admin-control-panel/show-advanced-options.md) are shown
- **Read more:** [Turn on search suggestions](../../official-add-ons/enhanced-search/tuning/turn-on-search-suggestions.md), [Pick a result from search suggestions](../../official-add-ons/enhanced-search/tuning/use-search-suggestions.md), [Search the board](../../using/finding-content/search-the-board.md)

## Options in this group on other pages {#other-options}

XenForo also shows these options in this group:

- [Enable search engine](./system-and-performance.md#enableSearch)

<!-- lint enable prose maximum-heading-length -->

<!-- generated:end -->

## Related

- [Search the board](../../using/finding-content/search-the-board.md)
- [Work through search results](../../using/finding-content/search-results.md)
- [Search and the search index](../../concepts/system/search.md)
- [Search returns missing or no results](../../troubleshooting/features/search-results-missing.md)
- [Turn on search suggestions](../../official-add-ons/enhanced-search/tuning/turn-on-search-suggestions.md)
- [Options](../../concepts/board/options.md)
- [Change an option](../../running/system/admin-control-panel/change-an-option.md)
- [Options by group](./index.md)
