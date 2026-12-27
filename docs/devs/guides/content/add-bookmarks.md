---
title: Add a bookmark handler
description: Let members save your add-on's content to their bookmarks, with a message and labels, and find it again.
type: how-to
covers:
  - extension-point:XF:bookmark-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [bookmark](../../../manual/using/finding-content/bookmark-content.md) saves a link to content in a member's private list. As an add-on developer, add a bookmark handler so that members can bookmark your content as they do posts. XenForo stores the bookmarks and supplies the forms and the list, so there's little to write, and your table needs no new columns.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](./register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the text in `message`, a state in `item_state` and the public [route](../../concepts/architecture/routing.md) `demo-items`. The [entity](../../concepts/data/entities-finders-repositories.md) has a `canView()` method and a `User` relation to the author, and implements `XF\Entity\LinkableInterface`, which gives XenForo the content's title and URL.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows an item.

## Steps

### Prepare the entity

1. Add XenForo's bookmark trait to the entity class, with a method that says which items can be bookmarked:

   ```php
   use \XF\Entity\BookmarkTrait;

   protected function canBookmarkContent(&$error = null)
   {
       return $this->item_state == 'visible';
   }
   ```

   The trait also checks that the visitor is logged in and has XenForo's **View own bookmarks** and **Create bookmark** [permissions](../../../manual/concepts/groups-and-permissions/permissions.md), so you don't need one of your own.

2. In `getStructure()`, after `$structure->contentType` and the list of relations, add the trait's relation:

   ```php
   static::addBookmarkableStructureElements($structure);
   ```

3. Call the trait when an item is saved or deleted, so that deleting an item deletes its bookmarks. If the entity already has these methods, add the calls to them:

   ```php
   protected function _postSave()
   {
       $this->_postSaveBookmarks();
   }

   protected function _postDelete()
   {
       $this->_postDeleteBookmarks();
   }
   ```

### Create the handler

1. Create a class that extends `XF\Bookmark\AbstractHandler`. It can be empty, because XenForo gets the title, link and author from the entity:

   ```php
   <?php

   namespace Demo\Example\Bookmark;

   use XF\Bookmark\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
   }
   ```

   If the entity doesn't implement `LinkableInterface`, override `getContentTitle()` and `getContentRoute()`. If it has no `User` relation, override `getContentUser()`.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     bookmark_handler_class 'Demo\Example\Bookmark\ItemHandler'
   ```

### Show the bookmark link

1. Add an action to the public controller that hands over to XenForo's [controller plugin](../controllers-and-routes/use-a-controller-plugin.md). It must be named `actionBookmark`, because the bookmarks list links to `demo-items/bookmark` for editing and deleting:

   ```php
   public function actionBookmark(ParameterBag $params)
   {
       $item = $this->assertViewableRecord('Demo\Example:Item', $params->item_id);

       return $this->plugin(\XF\ControllerPlugin\BookmarkPlugin::class)
           ->actionBookmark($item, $this->buildLink('demo-items/bookmark', $item));
   }
   ```

2. Add the link to the template that shows the item. It's left out if the visitor can't bookmark:

   ```html
   <xf:macro id="bookmark_macros::link"
       arg-content="{$item}"
       arg-confirmUrl="{{ link('demo-items/bookmark', $item) }}" />
   ```

   For a button instead of a link, use `bookmark_macros::button`.

3. [Add a public template](../templates/add-a-template.md) named `bookmark_item_` followed by your content type, here `bookmark_item_demo_item`. The bookmarks list shows it when the member didn't write a message:

   ```html
   {{ snippet($content.message, max_length($bookmark, 'message'), {'stripQuote': true}) }}
   ```

## Check that it worked

1. Open an item and select **Add bookmark**. This saves the bookmark, and opens a form for an optional message and labels.
2. Open the **Bookmarks** tab in your account menu. The item is listed, with an extract of its text.

## Undo the change

Remove the bookmark link, the controller action, the trait and the calls to it from your code. Then delete the `bookmark_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the `bookmark_item_demo_item` template. The bookmarks stay in XenForo's own table until you [remove your content type's data](./register-a-content-type.md#clean-up-when-your-add-on-is-uninstalled).

## Related

- [Create or use a controller plugin](../controllers-and-routes/use-a-controller-plugin.md)
- [The entity life cycle](../../concepts/data/entity-lifecycle.md): when `_postSave()` and `_postDelete()` run
- [Content features](./index.md): other features you can add to your content
