---
title: Search index and result tuning
description: Check and optimize the Elasticsearch index, change how text is indexed and results are ranked, and turn on suggestions.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

[XenForo Enhanced Search](../index.md) is an add-on that uses Elasticsearch, a separate search program, to search your [board](../../../concepts/board/index.md). It works without any tuning. These pages are for administrators who want to check that it's healthy, or to change what searches find and which results come first. Before you start, Enhanced Search must be [connected to an Elasticsearch server](../setup/connect-to-elasticsearch.md). On XenForo Cloud, it's set up for you.

Most of the settings are in the [admin control panel](../../../running/system/admin-control-panel/index.md), at **Setup > Enhanced search**. Search suggestions are the exception: their option is in **Setup > Options > Search options**. You need the **Manage options** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and **Rebuild caches** for changes that need the index rebuilt.

## Look after the index

The index is the copy of your board's text that Elasticsearch searches.

- [The Elasticsearch index](./elasticsearch-index.md): what's in it, and which changes mean you have to rebuild it
- [Check the Elasticsearch server status](./check-server-status.md): whether the server responds, how much is indexed and how long searches take
- [Optimize the Elasticsearch index](./optimize-the-index.md): what to do when **Optimization required** says **Yes**

## Change what searches find

- [Configure how text is indexed](./configure-text-indexing.md): match other forms of a word, ignore accents or leave out common words. You have to rebuild the index afterward.
- [Favor newer content in search results](./favor-newer-content.md): choose how much a result's age counts when results are in order of relevance. This needs no rebuild.
- [Turn on search suggestions](./turn-on-search-suggestions.md): show matching content while someone types a search

## Use the search as a member

- [Search by relevance](./search-by-relevance.md): put the best matches first
- [Pick a result from search suggestions](./use-search-suggestions.md): open a result without leaving the search box

## Related

- [Enhanced Search setup](../setup/index.md): connect to Elasticsearch, build the index and fix connection problems
- [Similar threads](../similar-threads/index.md): settings for the related threads that Enhanced Search finds
- [Search and the search index](../../../concepts/system/search.md): how searching works on any board
