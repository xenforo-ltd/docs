---
title: Add a control panel search handler
description: Make an add-on's control panel items findable in the control panel search with an admin search handler.
type: how-to
covers:
  - extension-point:XF:admin-search-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

The [quick search](../../../manual/running/system/admin-control-panel/search-the-admin-control-panel.md) at the top of the admin control panel finds options, templates, members and other items by name. If administrators manage items in your add-on, such as categories, add an admin search handler so that they can find them there too. This guide is for add-on developers.

Options, phrases, templates and navigation entries that your add-on adds are already found, without a handler.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the items, and [register its content type](../content/register-a-content-type.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Category`, with a `title` column, and the content type `demo_category`.
- [Add control panel pages](../controllers-and-routes/add-a-control-panel-page.md) for the items, with one that edits an item. The examples use the admin link `demo-categories/edit` and the [admin permission](../options-and-permissions/add-an-admin-permission.md) `demoExample`.

## Steps

1. Create `AdminSearch/CategoryHandler.php` in your add-on:

   ```php
   <?php

   namespace Demo\Example\AdminSearch;

   use XF\AdminSearch\AbstractFieldSearch;

   class CategoryHandler extends AbstractFieldSearch
   {
       protected $searchFields = ['title'];

       protected function getFinderName()
       {
           return 'Demo\Example:Category';
       }

       protected function getRouteName()
       {
           return 'demo-categories/edit';
       }

       public function getDisplayOrder()
       {
           return 45;
       }

       public function isSearchable()
       {
           return \XF::visitor()->hasAdminPermission('demoExample');
       }
   }
   ```

   - `$searchFields` lists the columns to search. The first one is also the result's title.
   - `getRouteName()` is the admin link that a result opens.
   - `getDisplayOrder()` places your group among the others. Lower numbers come first: options are `10`, members `30`, nodes `45` and templates `60`.
   - `isSearchable()` hides the results from administrators who can't open them. Without it, every administrator sees them.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     admin_search_class 'Demo\Example\AdminSearch\CategoryHandler'
   ```

3. Name the group of results. [Add a phrase](../templates/add-a-phrase.md) such as "Example categories", here `demo_example_categories`, and set it as the content type's plural name:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_category \
     phrase_plural demo_example_categories
   ```

### Show more in each result

Override `getTemplateParams()` to add text after the title, such as the number of items in a category. The keys `extra` and `meta` are both shown:

```php
protected function getTemplateParams(\XF\Mvc\Router $router, \XF\Mvc\Entity\Entity $record, array $templateParams)
{
    return $templateParams + ['extra' => $record->item_count];
}
```

To limit which items are searched, override `getFinderConditions()` and add conditions to the finder it receives.

### Search titles that are phrases

If the titles of your items are [phrases](../../concepts/systems/phrases.md) rather than a column, extend `XF\AdminSearch\AbstractPhrased` instead. It searches the item's ID and the text of its phrases. Replace `$searchFields` with these methods:

```php
protected function getContentIdName()
{
    return 'category_id';
}

public function getRelatedPhraseGroups()
{
    return ['demo_category_title'];
}
```

This finds phrases named `demo_category_title.` followed by the item's ID, such as `demo_category_title.5`. The entity also needs a `title` getter that returns the phrase.

For any other kind of search, extend `XF\AdminSearch\AbstractHandler` and write `search()` and `getTemplateData()` yourself.

## Check that it worked

1. Select the magnifying glass icon at the top right of the admin control panel, and type part of a category's title. The category appears under your group's name.
2. Select it. Its edit page opens.
3. Log in as an administrator without the permission, and search again. The category isn't listed.

If nothing appears, [show advanced options](../../../manual/running/system/admin-control-panel/show-advanced-options.md), go to **Setup > Options > Admin control panel**, and check that your type is selected in **Quick search content types**. XenForo adds each registered type to that list, and an administrator can turn it off.

## Undo the change

Go to **Development > Execution manipulation > Content types**, select the `admin_search_class` field, select **Delete** and confirm. Then delete the class.

## Related

- [Add a log search handler](./add-a-log-search-handler.md): for logs rather than items
- [Add a search handler](./make-content-searchable.md): for the search that members use
- [Admin control panel options](../../../manual/reference/options/admin-control-panel.md)
- [Content types and content type handlers](../../concepts/data/content-types.md)
