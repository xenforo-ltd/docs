---
title: Map search metadata to Elasticsearch
description: Declare your search handler's metadata with the right types, so that filters and custom orders work on boards that use Enhanced Search.
type: how-to
covers:
  - extension-point:XFES:elasticsearch-metadata
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Search metadata is the set of values, such as a category ID, that a [search handler](./make-content-searchable.md) stores with each record so that searches can filter by them. [XenForo Enhanced Search](../../../manual/official-add-ons/enhanced-search/index.md) keeps the search index in Elasticsearch, where each value needs a type. It takes the types from your handler, so you don't write any Elasticsearch code. As an add-on developer, follow this guide when your handler has metadata, even if your own board uses the MySQL index.

## Before you start

- [Add a search handler](./make-content-searchable.md). The examples continue with the content type `demo_item`.
- To test, use a development board with [Enhanced Search connected](../../../manual/official-add-ons/enhanced-search/setup/connect-to-elasticsearch.md), and an index name that no other board uses.
- To recreate the index, you need the **Manage options** and **Rebuild caches** [admin permissions](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Declare and filter the metadata

1. In your handler's `setupMetadataStructure()` method, declare every key that `getIndexData()` puts in `metadata`:

   ```php
   public function setupMetadataStructure(MetadataStructure $structure)
   {
       $structure->addField('demo_category', MetadataStructure::INT);
       $structure->addField('demo_status', MetadataStructure::KEYWORD);
   }
   ```

   | Type | Elasticsearch type | Use it for |
   | --- | --- | --- |
   | `INT` | `long` | IDs and whole numbers |
   | `FLOAT` | `double` | Decimal numbers |
   | `BOOL` | `boolean` | True or false |
   | `KEYWORD` | `keyword` | Text to match exactly, such as a state |
   | `STR` | `text` | Text that's split into words. Filters look for an exact value, so they can miss it |

   A value can also be a list, such as several IDs. Declare the type of one entry.

2. Check the key names. All content types share one mapping, Elasticsearch's list of fields and their types. If two handlers declare the same key with different types, only one type is used, so start each key with your own prefix. Never use `type`, `title`, `title_suggest`, `message`, `date`, `user`, `discussion_id` or `hidden`, which XenForo sets itself. `tag` is for tag IDs.

3. Filter by the key in the handler, for example in `applyTypeConstraintsFromInput()`:

   ```php
   $query->withMetadata('demo_category', [3, 5]);
   $query->withMetadata('demo_status', 'closed', 'none');
   ```

   The third argument is `any` (the default), `all` or `none` of the values. The MySQL index supports the same filters, but it drops every character except letters, digits and underscores from a value, so `a-b` and `ab` match each other there.

### Recreate the index

An existing index doesn't get new fields or types from your handler. Do this after each change to the metadata structure, and tell your add-on's users to do it when they install or upgrade:

1. Go to **Setup > Enhanced search**. **Optimization required** says **Yes**.
   :::danger
   Optimizing deletes the index that the board searches. Until the rebuild finishes, members' searches miss content.
   :::
2. [Optimize the index](../../../manual/official-add-ons/enhanced-search/tuning/optimize-the-index.md), then rebuild it.

If you index a key without declaring it, it isn't in the mapping that XenForo creates. Elasticsearch then [chooses a type itself](https://www.elastic.co/docs/manage-data/data-store/mapping/dynamic-mapping).

### Order results by your own values

Metadata is for filtering. Declaring a key doesn't make it an order that members can choose. To add an order, return it from `getTypeOrder()` in the handler. An `SqlOrder` reads the value from your own table, here a `view_count` column, and works with both MySQL and Elasticsearch:

```php
public function getTypeOrder($order)
{
    if ($order == 'views')
    {
        return new \XF\Search\Query\SqlOrder(
            'demo_item.view_count DESC',
            new \XF\Search\Query\TableReference(
                'demo_item',
                'demo_item',
                'demo_item.item_id = search_index.discussion_id'
            )
        );
    }

    return null;
}
```

The three table arguments are its alias, its name and the join condition. `search_index` stands for the matches in both sources. Then offer the order in your search form's `order` macro:

```html
<xf:macro id="search_form_macros::order"
    arg-isRelevanceSupported="{$isRelevanceSupported}"
    arg-options="{{ {'views': phrase('demo_example_most_views')} }}"
    arg-input="{$input}" />
```

With Elasticsearch, this orders only the newest matches, usually four times as many as the **Maximum number of search/find new results** option, in **Setup > Options > Search options**, allows.

To change the relevance score instead, return an `XFES\Search\Query\FunctionOrder`. Its argument is one of Elasticsearch's [score functions](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-function-score-query), which can use your metadata. This one favors one category:

```php
if ($order == 'relevance' && \XF::isAddOnActive('XFES') && \XF::options()->xfesEnabled)
{
    return new \XFES\Search\Query\FunctionOrder([
        'filter' => ['term' => ['demo_category' => 3]],
        'weight' => 2,
    ]);
}
```

It has an effect only when the search has keywords. Keep the two checks: without the add-on the class doesn't exist, and while Enhanced Search is turned off, MySQL can't use the score function.

## Check that it worked

1. Go to **Setup > Enhanced search**. **Optimization required** says **No**.
2. Search with your filter. Only matching items are in the results.

If **Optimization required** changes back to **Yes** as soon as content is indexed, a key in `metadata` probably isn't declared.

## Undo the change

Remove the key from `getIndexData()`, `setupMetadataStructure()` and your filters, then recreate the index again.

## Related

- [The Elasticsearch index](../../../manual/official-add-ons/enhanced-search/tuning/elasticsearch-index.md)
- [The search system](../../concepts/systems/search.md): queries and constraints
- [Add a search source](./add-a-search-source.md): how Enhanced Search replaces the MySQL index
