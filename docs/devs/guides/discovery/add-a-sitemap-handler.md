---
title: Add a sitemap handler
description: Include an add-on's content in the XML sitemap with a sitemap handler.
type: how-to
covers:
  - extension-point:XF:sitemap-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

The [XML sitemap](../../../manual/running/communication-and-seo/search-engines/set-up-the-xml-sitemap.md) is a list of a board's pages that helps search engines find them. As an add-on developer, add a handler if your add-on has public pages that search engines should know about.

XenForo builds the sitemap in the background, three times a week by default. It asks your handler for your content in batches and writes one entry for each item that a guest can view.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) with a [finder](../data/create-a-finder.md), and [register its content type](../content/register-a-content-type.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type and table `demo_item`, the primary key `item_id`, the column `item_date` and the public route `demo-items`. It needs `canView()` and `isVisible()` methods: see [Build pages for your content](../controllers-and-routes/build-content-pages.md).

## Steps

1. Create the handler in `Sitemap/ItemHandler.php` in your add-on's directory:

   ```php
   <?php

   namespace Demo\Example\Sitemap;

   use Demo\Example\Finder\ItemFinder;
   use XF\Sitemap\AbstractHandler;
   use XF\Sitemap\Entry;

   class ItemHandler extends AbstractHandler
   {
       public function getRecords($start)
       {
           $ids = $this->getIds('demo_item', 'item_id', $start);

           return $this->app->finder(ItemFinder::class)
               ->where('item_id', $ids)
               ->with('Category')
               ->order('item_id')
               ->fetch();
       }

       public function isIncluded($record)
       {
           return $record->isVisible() && $record->canView();
       }

       public function getEntry($record)
       {
           $url = $this->app->router('public')->buildLink('canonical:demo-items', $record);

           return Entry::create($url, ['lastmod' => $record->item_date]);
       }
   }
   ```

   - `getRecords()` returns the next batch after the ID in `$start`. `getIds()` finds up to 2,000 IDs. Keep the order, and don't filter items out here: XenForo stops when a batch is empty, so a batch with nothing to show would end your part of the sitemap early.
   - `isIncluded()` is the place to filter. The [visitor](../../concepts/architecture/visitor.md) is a guest while the sitemap is built.
   - `getEntry()` returns the page's entry, or an array of entries if an item has several pages. Use the `canonical:` prefix, because the sitemap needs full URLs. `lastmod` is the time of the last change. Use the column for that if you have one.

   An entry can also have an `image`, with the full URL of a picture on the page.

2. If your content has its own permission to view it, check it once for the whole type, so that XenForo can skip the batches when guests don't have it:

   ```php
   public function basePermissionCheck()
   {
       return parent::basePermissionCheck()
           && \XF::visitor()->hasPermission('demoExample', 'view');
   }
   ```

3. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     sitemap_handler_class 'Demo\Example\Sitemap\ItemHandler'
   ```

Your content type is now a choice under **Included sitemap content** in the admin control panel, at **Setup > Options > XML sitemap generation**. It's named by the content type's `phrase` field. It's selected by default, so administrators don't have to turn it on.

## Check that it worked

1. Rebuild the sitemap in the board's root directory:

   ```bash
   php cmd.php xf-rebuild:sitemap
   ```

2. Open `<board-url>/sitemap.php`, with your board's URL in place of `<board-url>`. The file contains the URL of each item that guests can view. If it lists other files instead, the sitemap has been split: yours is in one of those.

3. Search the file for an item that guests can't view. It isn't there.

If none of your items are there, check that guests have your permission and the general [**View** permission](../../../manual/reference/permissions/general.md).

## Undo the change

Delete the `sitemap_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, and then the class. Your pages stay in the sitemap until it's next rebuilt.

## Related

- [View the sitemap log](../../../manual/running/communication-and-seo/search-engines/view-the-sitemap-log.md): when the sitemap was built, and how many entries it has
- [Add a search handler](../search/make-content-searchable.md): let visitors find your content with the board's own search
- [xf-rebuild commands](../../../manual/reference/commands/xf-rebuild.md)
