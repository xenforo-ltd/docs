---
title: Search by relevance
description: Get the best matches first on a board with Enhanced Search, and learn how short words and word forms are matched.
type: how-to
covers:
  - feature:XFES:relevance-search
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

Relevance puts the results that best match your words first, instead of the newest. On a board that uses [XenForo Enhanced Search](../index.md), an [add-on](../../../concepts/board/add-ons.md) that hands searching to a separate program called Elasticsearch, you can always order by relevance, and searches find more words. Anyone with the **Search** [permission](../../../concepts/groups-and-permissions/permissions.md) can use it.

## Steps

1. Select **Search** (the magnifying glass) at the top of the page.
2. Enter your words, then select **Search**. The results are in order of relevance unless you choose another order.
3. To change the order, select your search words in the heading of the results page. The search form opens with your search filled in.
4. In **Order by**, choose **Relevance** or **Date** (newest first), then select **Search**.

### What Enhanced Search does differently

- **Short words count.** XenForo's built-in search ignores words with fewer than three letters by default. Enhanced Search accepts them, so you can search for "PC" or "TV".
- **Common words count.** The built-in search also ignores words such as "about" and "the". Enhanced Search ignores common words only if an administrator has chosen which ones.
- **Other forms of a word can match.** If an administrator has turned on word stemming, a search for "test" also finds "tests", "testing" and "tested". Putting words in quotation marks finds them together and in order, but still matches their other forms.
- **Accents may not matter.** If an administrator has turned on accent removal, "esta" also finds "está".
- **Newer content can rank higher.** Unless an administrator has turned this off, a recent post comes before an older one that matches equally well.

A result still has to contain all your words. If you get too many, [narrow the search](../../../using/finding-content/narrow-a-search.md).

Administrators control common words, word forms and accents in [Configure how text is indexed](./configure-text-indexing.md), where all three settings are off to begin with. They control the ranking of newer content in [Favor newer content in search results](./favor-newer-content.md).

## Check that it worked

The best matches are at the top, so the dates in the list are no longer in order. If they run from newest to oldest, open the search form again and check **Order by**.

## Related

- [Work through search results](../../../using/finding-content/search-results.md)
- [Pick a result from search suggestions](./use-search-suggestions.md)
- [Search and the search index](../../../concepts/system/search.md): how the built-in search compares
