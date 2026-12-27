---
title: Add a trending content handler
description: Include an add-on's content in trending content with a trending content handler.
type: how-to
covers:
  - extension-point:XF:trending-content-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

[Trending content](../../../manual/using/finding-content/trending-content.md) is a list of the content with the most recent activity, which administrators show in a [widget](../../../manual/concepts/board/widgets.md). As an add-on developer, add a handler so that your content can appear there, on its own or mixed with threads.

XenForo ranks everything in the activity log by its views, replies, reactions and votes. The handler loads the items that made the list, removes the ones the visitor can't view, and shows the rest with your template.

## Before you start

- [Add an activity log handler](./log-content-activity.md). Without logged activity, your content is never ranked.
- Implement `LinkableInterface` in your [entity](../../concepts/data/entities-finders-repositories.md), which gives the list each item's title and link. See [Interfaces your entity needs](./index.md#interfaces-your-entity-needs).
- The entity needs a `canView()` method: see [Build pages for your content](../controllers-and-routes/build-content-pages.md). The examples use `Demo\Example:Item` with the [content type](../../concepts/data/content-types.md) `demo_item`, the columns `message`, `user_id` and `item_date`, and the relations `User` and `Category`.

If your content type has an activity log handler, always add this one too. Logged items take places in the ranking, which holds 200 items, even when nothing can show them.

## Steps

1. Create the handler in `TrendingContent/ItemHandler.php` in your add-on's directory:

   ```php
   <?php

   namespace Demo\Example\TrendingContent;

   use Demo\Example\Entity\Item;
   use XF\Mvc\Entity\AbstractCollection;
   use XF\TrendingContent\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getEntityWith(string $style): array
       {
           return ['User', 'Category'];
       }

       public function filterContent(AbstractCollection $content): AbstractCollection
       {
           return $content->filter(function (Item $item): bool
           {
               return $item->canView() && !\XF::visitor()->isIgnoring($item->user_id);
           });
       }
   }
   ```

   Always override `filterContent()`. By default it removes nothing, so everyone would see the titles of private and deleted items.

   `getEntityWith()` names the relations to load with the items. `$style` is the widget's display style: `simple`, `full` (**Standard** on the widget's form) or `carousel`. If your item's text is in another entity, load that too, except for `simple`, which doesn't show it.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     trending_content_handler_class 'Demo\Example\TrendingContent\ItemHandler'
   ```

3. [Add a public template](../templates/add-a-template.md) named `trending_content_item_` and your content type, here `trending_content_item_demo_item`. It needs three [macros](../../../manual/concepts/styles-and-languages/template-syntax.md), one for each display style. The `full` style uses `article`:

   ```html
   <xf:macro id="simple" extends="trending_content_item::simple"
       arg-result="!" arg-content="!" arg-snippetLength="{{ 0 }}">

       <xf:extension id="image">
           <xf:avatar user="{$content.User}" size="xxs" />
       </xf:extension>
       <xf:extension id="meta">
           <li><xf:username user="{$content.User}" /></li>
           <li><xf:date time="{$content.item_date}" /></li>
       </xf:extension>
   </xf:macro>

   <xf:macro id="article" extends="trending_content_item::article"
       arg-result="!" arg-content="!" arg-snippetLength="{{ 0 }}">

       <xf:extension id="snippet">
           {{ snippet($content.message, $snippetLength, {'stripQuote': true}) }}
       </xf:extension>
       <xf:extension id="meta">
           <li><xf:username user="{$content.User}" /></li>
           <li><xf:date time="{$content.item_date}" /></li>
       </xf:extension>
   </xf:macro>

   <xf:macro id="carousel" extends="trending_content_item::carousel"
       arg-result="!" arg-content="!" arg-snippetLength="{{ 0 }}">

       <xf:extension id="image">
           <xf:avatar user="{$content.User}" size="m" notooltip="true" />
       </xf:extension>
       <xf:extension id="snippet">
           {{ snippet($content.message, $snippetLength, {'stripQuote': true}) }}
       </xf:extension>
       <xf:extension id="meta">
           <li><xf:username user="{$content.User}" /></li>
           <li><xf:date time="{$content.item_date}" /></li>
       </xf:extension>
   </xf:macro>
   ```

   The macros they extend add the title, linked to the item. Each `xf:extension` fills one part of the layout, and a part you leave out isn't shown.

## Check that it worked

1. View an item and reply to it, so that it has some activity.
2. In the admin control panel, go to **Appearance > Widgets** and [add a widget](../../../manual/running/appearance/navigation-and-widgets/set-up-a-widget.md) with the definition **Trending content**. Set **Content type** to yours, and choose a position on a page you can open.
3. Open that page twice. The first visit starts a [job](../../concepts/data/job-queue.md) that works out the ranking, so the widget is missing until the job has run. The item is then listed.
4. Edit the widget to try the other display styles, and view the page as someone who can't view the item. They don't see it.

A ranking is kept for 15 minutes, so later activity takes that long to change the order. The points for each kind of activity are in **Trending content weights**, an [advanced option](../../../manual/running/system/admin-control-panel/show-advanced-options.md) in [**Setup > Options > Logging options**](../../../manual/reference/options/logging.md). By default, votes count for nothing.

## Undo the change

First change or delete the widgets whose **Content type** is yours, because XenForo logs an error each time it tries to show a widget set to a type without a handler. Then delete the `trending_content_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, the template and the class. [Remove the activity log handler](./log-content-activity.md#undo-the-change) too.

## Related

- [Add a featured content handler](./add-a-featured-content-handler.md): content that moderators choose, shown in the same three styles
- [Create a widget definition](../widgets/create-a-widget.md): when you want a list that works differently
- [Logging options](../../../manual/reference/options/logging.md): how long activity is kept and how it's scored
