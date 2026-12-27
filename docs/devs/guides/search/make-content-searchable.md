---
title: Add a search handler
description: Make an add-on's content searchable with a search data handler, its metadata structure and the `Indexable` behavior.
type: how-to
covers:
  - extension-point:XF:search-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A search handler lets members find your add-on's content with the board's [search](../../../manual/using/finding-content/search-the-board.md). As an add-on developer, you write a class that turns an [entity](../../concepts/data/entities-finders-repositories.md) into a record for the [search index](../../concepts/systems/search.md), and a [template](../../../manual/concepts/styles-and-languages/templates.md) that shows it as a result. The `Indexable` [behavior](../../concepts/data/entity-behaviors.md) then updates the index whenever the content changes.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) with a single numeric primary key. The examples use `Demo\Example:Item`, with the columns `item_id`, `category_id`, `user_id`, `title`, `message`, `item_state` and `item_date`, and the relations `Category` and `User`. `Category` points to a `Demo\Example:Category` entity with a `title` column.
- [Register its content type](../content/register-a-content-type.md), here `demo_item`, with the `entity` field. Search uses that field to load your content.
- Give the entity a `canView(&$error = null)` method. Search calls it for each result, and leaves out what the visitor can't view.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the `canView()` method and a page that shows an item. The examples use the route `demo-items`.

## Steps

### Create the handler

1. Create `Search/Data/Item.php` in your add-on:

   ```php
   <?php

   namespace Demo\Example\Search\Data;

   use XF\Mvc\Entity\Entity;
   use XF\Search\Data\AbstractData;
   use XF\Search\IndexRecord;
   use XF\Search\MetadataStructure;

   class Item extends AbstractData
   {
       public function getEntityWith($forView = false)
       {
           return $forView ? ['Category', 'User'] : ['Category'];
       }

       public function getIndexData(Entity $entity)
       {
           if (!$entity->Category)
           {
               return null;
           }

           $index = IndexRecord::create('demo_item', $entity->item_id, [
               'title' => $entity->title,
               'message' => $entity->message,
               'date' => $entity->item_date,
               'user_id' => $entity->user_id,
               'discussion_id' => $entity->item_id,
               'metadata' => [
                   'demo_category' => $entity->category_id,
               ],
           ]);

           if ($entity->item_state != 'visible')
           {
               $index->setHidden();
           }

           return $index;
       }

       public function setupMetadataStructure(MetadataStructure $structure)
       {
           $structure->addField('demo_category', MetadataStructure::INT);
       }

       public function getResultDate(Entity $entity)
       {
           return $entity->item_date;
       }

       public function getTemplateData(Entity $entity, array $options = [])
       {
           return [
               'item' => $entity,
               'options' => $options,
           ];
       }
   }
   ```

   - `getEntityWith()` names the relations to load with each item, to save queries.
   - `getIndexData()` returns the record to index, or `null` to keep an item out of the index. Hidden records are found only by [moderators](../../../manual/moderating/concepts/moderators.md), and only if `canView()` allows it.
   - `metadata` holds the values you want to filter by. Declare each one in `setupMetadataStructure()`, with a key that starts with your own prefix. [Map search metadata to Elasticsearch](./map-elasticsearch-metadata.md) lists the types.
   - `discussion_id` is the ID of the item that a record belongs to. A comment would use the ID of the item it's on.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     search_handler_class 'Demo\Example\Search\Data\Item'
   ```

3. [Add the public template](../templates/add-a-template.md) that shows a result. Its name is `search_result_` followed by the content type, here `search_result_demo_item`:

   ```html
   <li class="block-row block-row--separated" data-author="{{ $item.User.username }}">
       <div class="contentRow">
           <span class="contentRow-figure">
               <xf:avatar user="{$item.User}" size="s" />
           </span>
           <div class="contentRow-main">
               <h3 class="contentRow-title">
                   <a href="{{ link('demo-items', $item) }}">{{ highlight($item.title, $options.term) }}</a>
               </h3>
               <div class="contentRow-snippet">{{ snippet($item.message, 300, {'term': $options.term, 'stripQuote': true}) }}</div>
               <div class="contentRow-minor">
                   <xf:date time="{$item.item_date}" />
               </div>
           </div>
       </div>
   </li>
   ```

### Keep the index up to date

In the entity's `getStructure()` method, check that `$structure->contentType` is `demo_item`, then add the behavior:

```php
$structure->behaviors['XF:Indexable'] = [
    'checkForUpdates' => ['title', 'message', 'category_id', 'user_id', 'item_date', 'item_state'],
];
```

List every column that `getIndexData()` reads. XenForo indexes a new item when it's saved, indexes it again when one of these columns changes, and removes it when it's deleted.

If each item also has comments with their own search handler, add `XF:IndexableContainer` to the item. It indexes the comments again when a column that they depend on changes, and removes them when the item is deleted. Its settings are `childContentType`, `childIds` (a function that returns the comments' IDs) and `checkForUpdates`.

### Index existing content

The behavior doesn't add content that already exists. On your own board, run this in the board's root directory:

```bash
php cmd.php xf-rebuild:search --type=demo_item
```

If boards already use your add-on without search, queue a job that rebuilds the index when they upgrade. Use `postUpgrade()` in your [Setup class](../add-ons/write-a-setup-class.md), because the handler isn't registered while the upgrade steps run:

In this example, `1010070` is the [version ID](../../concepts/add-ons/add-on-lifecycle.md) of the first release with search:

```php
public function postUpgrade($previousVersion, array &$stateChanges)
{
    if ($previousVersion < 1010070)
    {
        $this->app->jobManager()->enqueueUnique(
            'demoExampleSearch',
            \XF\Job\SearchRebuild::class,
            ['type' => 'demo_item'],
            false
        );
    }
}
```

### Add a tab to the search page

Your content now appears when someone searches everything. To let members search only your content, and filter it by category, add a tab with its own form.

1. Add these methods to the handler, with `use XF\Http\Request;` and `use XF\Search\Query\Query;` at the top of the file:

   ```php
   public function getSearchFormTab()
   {
       return [
           'title' => \XF::phrase('demo_example_search_items'),
           'order' => 500,
       ];
   }

   public function getSearchFormData()
   {
       $categories = \XF::finder(\Demo\Example\Entity\Category::class)->order('title')->fetch();

       return ['categories' => $categories];
   }

   public function applyTypeConstraintsFromInput(Query $query, Request $request, array &$urlConstraints)
   {
       $categoryId = $request->filter('c.category', 'uint');
       if ($categoryId)
       {
           $query->withMetadata('demo_category', $categoryId);
       }
       else
       {
           unset($urlConstraints['category']);
       }
   }
   ```

   Tabs with a lower `order` come first. `$urlConstraints` is what XenForo remembers of the form, so remove the fields that weren't filled in.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_search_items`, such as "Search items".

3. Add the public template `search_form_demo_item`. Name your own fields `c[…]`:

   ```html
   <xf:title>{{ phrase('demo_example_search_items') }}</xf:title>

   <xf:macro id="search_form_macros::keywords" arg-input="{$input}" />
   <xf:macro id="search_form_macros::user" arg-input="{$input}" />
   <xf:macro id="search_form_macros::date" arg-input="{$input}" />

   <xf:selectrow name="c[category]" value="{$input.c.category}" label="{{ phrase('category') }}">
       <xf:option value="">{{ phrase('(any)') }}</xf:option>
       <xf:foreach loop="$categories" value="$category">
           <xf:option value="{$category.category_id}">{$category.title}</xf:option>
       </xf:foreach>
   </xf:selectrow>

   <xf:macro id="search_form_macros::order"
       arg-isRelevanceSupported="{$isRelevanceSupported}"
       arg-input="{$input}" />
   ```

To include your items in [search suggestions](../../../manual/official-add-ons/enhanced-search/tuning/turn-on-search-suggestions.md), which need Enhanced Search, also implement `XF\Search\Data\AutoCompletableInterface` in the handler.

### Leave out private categories early

XenForo collects a limited number of matches, then removes those the visitor can't view. If many of your items are private, visitors can get few results. When your categories have a `canView()` method, exclude the private ones from the query itself, with `use XF\Search\Query\MetadataConstraint;` at the top of the file:

```php
public function getTypePermissionConstraints(Query $query, $isOnlyType)
{
    $skip = [];
    foreach (\XF::finder(\Demo\Example\Entity\Category::class)->fetch() AS $category)
    {
        if (!$category->canView())
        {
            $skip[] = $category->category_id;
        }
    }

    return $skip
        ? [new MetadataConstraint('demo_category', $skip, MetadataConstraint::MATCH_NONE)]
        : [];
}
```

These constraints also apply when someone searches everything, so use only `MATCH_NONE`, on a key that no other content type has. Otherwise you hide other content.

## Check that it worked

1. Create an item with an unusual word in its title.
2. Search the board for that word. The item is in the results, and selecting it opens its page.
3. Select **Search** at the top of the page, then **Advanced search...**. Select your tab, choose another category and search again. The item isn't found.

If an older item is missing, run the rebuild command again.

## Undo the change

Remove the behavior first, because saving an item without a handler causes an error. Then go to **Development > Execution manipulation > Content types**, select the `search_handler_class` field, select **Delete** and confirm. Delete the templates and the class.

XenForo ignores index entries whose content type has no handler. To delete them from the MySQL index, run this query, which also belongs in your add-on's uninstall steps:

```php
$this->db()->delete('xf_search_index', 'content_type = ?', 'demo_item');
```

## Related

- [The search system](../../concepts/systems/search.md)
- [Add a tag handler](../content/add-tags.md): then call `$index->indexTags()` with the item's tags in `getIndexData()`
- [Rebuild the search index](../../../manual/running/system/logs-and-maintenance/rebuild-the-search-index.md)
- [Content types and content type handlers](../../concepts/data/content-types.md)
