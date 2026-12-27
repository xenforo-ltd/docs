---
title: The search system
description: How search handlers fill the index, how a query and its constraints find content, and how MySQL, Elasticsearch or another source does the work.
type: explanation
covers:
  - concept:XF:search-system
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

XenForo's search finds threads, posts, pages and other content from one search box, whichever engine does the matching. It's built from two replaceable parts. A search handler knows one kind of content, and a search source knows one search engine. As an add-on developer, you need to know which part does what, to make your own content searchable or to run a search from your code.

## Handlers and sources

A **search handler** is a class that extends `XF\Search\Data\AbstractData` and belongs to a [content type](../data/content-types.md), such as `post`. It decides what text goes into the index, who can see a result, and how a result looks. XenForo has handlers for threads, posts, pages, profile posts and their comments, and direct messages.

A **search source** is a class that extends `XF\Search\Source\AbstractSource`. It stores the index and runs queries against it. A board uses one source at a time. The default is `XF\Search\Source\MySqlFt`, which uses MySQL's full-text search. [XenForo Enhanced Search](../../../manual/official-add-ons/enhanced-search/index.md) replaces it with Elasticsearch, and an add-on can [supply another](../../guides/search/add-a-search-source.md).

Between them is `XF\Search\Search`, the object you get from `\XF::app()->search()`. Your code talks to this object, never to a source, so the same handler and the same query work with any engine.

## What's in the index

The [search index](../../../manual/concepts/system/search.md) is a separate copy of the text, arranged for searching. When an item needs indexing, its handler's `getIndexData()` turns the [entity](../data/entities-finders-repositories.md) into an `XF\Search\IndexRecord`. This is a record for an item in an add-on:

```php
$record = IndexRecord::create('demo_item', $entity->item_id, [
    'title' => $entity->title,
    'message' => $entity->description,
    'date' => $entity->item_date,
    'user_id' => $entity->user_id,
    'discussion_id' => $entity->item_id,
    'metadata' => ['demo_category' => $entity->category_id],
]);
```

The title and message are the text to search. `discussion_id` groups records that belong together: every post has the ID of its thread, so a search can show each thread once. A record can also be marked as hidden with its `setHidden()` method, for content that is deleted or waiting for approval. One record can stand for two items: a thread's record holds its title and its first post, so the first post has no record of its own.

**Metadata** is everything else you want to filter by, as names and values. A post's metadata has its forum (stored as `node`, because a forum is a [node](./nodes-and-types.md)), its thread and its prefix. The handler also declares a type for each name, such as integer or keyword. The MySQL source ignores the types, but [Elasticsearch uses them](../../guides/search/map-elasticsearch-metadata.md).

If `getIndexData()` returns `null`, the item stays out of the index.

## When the index is updated

The `XF:Indexable` [behavior](../data/entity-behaviors.md) keeps the index in step with an entity. It indexes the item when it's created or when one of the columns listed in its `checkForUpdates` setting changes, and removes it when it's deleted. The work happens once, at the end of the request, however many times the entity was saved.

Some changes affect many records. When a thread moves to another forum, the `node` value of every post in it is out of date. The `XF:IndexableContainer` behavior on the thread handles this with a [job](../data/job-queue.md) that indexes the posts again.

A change made with a direct database query bypasses both behaviors, so the index doesn't see it. The same is true of content that existed before its handler. An administrator can [rebuild the index](../../../manual/running/system/logs-and-maintenance/rebuild-the-search-index.md) to include it.

## Queries and constraints

A query is an object that describes what to find. The source translates it into full-text SQL or an Elasticsearch request:

```php
$search = \XF::app()->search();

$query = $search->getQuery()
    ->withKeywords('bicycle')
    ->inType('demo_item')
    ->newerThan(\XF::$time - 30 * 86400)
    ->withMetadata('demo_category', [3, 5]);

$results = $search->search($query);
$items = $search->getResultSet($results)->getResultsData();
```

The result of `search()` is a list of content types and IDs. The result set then loads the entities.

There are three kinds of constraint, and the difference matters most when a search covers several content types:

- A **metadata constraint** tests a value in the index: any of the values, all of them, or none of them. It applies to every record. In a search of all content, a constraint for `demo_category` 3 removes everything that has no `demo_category`.
- A **type metadata constraint** applies its test only to the content types you name. Records of other types pass.
- An **SQL constraint** joins a database table, such as `xf_thread`, for values that change too often to keep in the index. The minimum number of replies is an example, because the reply count changes with every reply. It's the most expensive kind.

## Permissions

A search must not reveal content that the visitor doesn't have [permission](./permissions.md) to view. XenForo checks this twice.

Before the query runs, each handler can add constraints for the visitor. The post handler lists the forums the visitor can't read, and excludes their `node` values. After the query, XenForo loads the results and asks the handler's `canViewContent()` about each one, which calls the entity's `canView()` by default.

The second check is what keeps private content out. The first is there because the source returns a limited number of results. If most of them are private and are removed afterward, the visitor sees a short list, or an empty one, although there were more matches further down.

## The search page

The search page adds a few things to the system. A handler can give its content a tab with its own form fields, and turn that input into constraints. XenForo saves the results of each search for at least a day, so moving to page two doesn't search again. If a member repeats a search within an hour, they get the saved results. Administrators and moderators always get a fresh search, and so does everyone in [debug mode](../add-ons/debugging.md). Remember that when a member reports that a search is out of date and you can't reproduce it.

Some features depend on the source. Suggestions while you type need a source that supports them: Elasticsearch does, MySQL doesn't.

## Related

- [Add a search handler](../../guides/search/make-content-searchable.md)
- [Map search metadata to Elasticsearch](../../guides/search/map-elasticsearch-metadata.md)
- [Add a search source](../../guides/search/add-a-search-source.md)
- [Search and the search index](../../../manual/concepts/system/search.md): the same system, as an administrator sees it
- [Content types and content type handlers](../data/content-types.md)
