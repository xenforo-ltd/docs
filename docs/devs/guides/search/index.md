---
title: Search
description: Make an add-on's content searchable, and add search sources and control panel search handlers.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

XenForo has three separate searches: the one members use on the board, the quick search at the top of the [admin control panel](../../../manual/running/system/admin-control-panel/index.md), and **Search logs** in the control panel. None of them finds your add-on's data until you write a class, called a handler, that tells the search how to read it. This section is for add-on developers who want their data to be found.

## Which one to use

| You want | Add |
| --- | --- |
| members to find content they or others posted | a search handler |
| administrators to jump to an item they manage, such as a category | a control panel search handler |
| administrators to find entries in a log your add-on keeps | a log search handler |

Each handler belongs to a [content type](../../concepts/data/content-types.md), a short name such as `demo_item` that identifies a kind of data. You name the handler's class in a field of the content type, so [register the content type](../content/register-a-content-type.md) first.

## How the three differ

The board's search looks in an index, a separate copy of the text. Your handler decides what goes into the index, and a [behavior](../../concepts/data/entity-behaviors.md) on your [entity](../../concepts/data/entities-finders-repositories.md) (the class for one row of your table) keeps it up to date. The index is kept by a search source: MySQL by default, or Elasticsearch when the board uses [XenForo Enhanced Search](../../../manual/official-add-ons/enhanced-search/index.md). The same handler works with both.

The two control panel searches have no index. They query your tables directly each time, so a handler is all they need.

## Search on the board

- [Add a search handler](./make-content-searchable.md): index your content, show it in results and add a search form
- [Map search metadata to Elasticsearch](./map-elasticsearch-metadata.md): choose field types, so that filters also work with Enhanced Search
- [Add a search source](./add-a-search-source.md): replace MySQL with another search engine

## Search in the admin control panel

- [Add a control panel search handler](./add-a-control-panel-search-handler.md)
- [Add a log search handler](./add-a-log-search-handler.md)

## Related

- [The search system](../../concepts/systems/search.md): how handlers, queries and sources work together
- [Search and the search index](../../../manual/concepts/system/search.md): the same search, as an administrator sees it
- [Add a tag handler](../content/add-tags.md): let members find your content by its tags
- [Add a sitemap handler](../discovery/add-a-sitemap-handler.md): help outside search engines find your content
