---
title: Add a news feed handler
description: Show activity on an add-on's content in the news feed with a news feed handler and the `NewsFeedPublishable` behavior.
type: how-to
covers:
  - extension-point:XF:news-feed-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

The news feed records what members do, such as posting a thread. It fills three lists: [Latest activity](../../../manual/using/finding-content/latest-activity.md), [Your news feed](../../../manual/using/finding-content/news-feed.md) (the members you follow) and the latest activity on a member's profile. As an add-on developer, add a handler so that these lists include your content.

A [behavior](../../concepts/data/entity-behaviors.md) on your [entity](../../concepts/data/entities-finders-repositories.md) adds an entry when an item is created and removes it when the item is deleted. The handler loads the content and shows it with your template. XenForo deletes entries after 90 days.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item` with the content type `demo_item`, the columns `title`, `message`, `user_id` and `item_date`, the relations `User` and `Category`, and the public route `demo-items`.
- The entity needs a `canView()` method, which decides who sees the entry, and an `isVisible()` method. [Build pages for your content](../controllers-and-routes/build-content-pages.md) adds both. Entries whose content isn't visible, such as a [soft-deleted item](../moderation/soft-delete-content.md), are marked as deleted for those who can still see them.

## Steps

Follow this order. Once an entity has the behavior, creating an item fails with an error if its content type has no handler.

1. Create the handler in `NewsFeed/ItemHandler.php` in your add-on's directory. `getEntityWith()` names the relations to load with each item, so that a list doesn't run a query for each entry:

   ```php
   <?php

   namespace Demo\Example\NewsFeed;

   use XF\NewsFeed\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getEntityWith()
       {
           return ['User', 'Category'];
       }
   }
   ```

   To keep some items out of the feed, override `isPublishable($entity, $action)` and return `false` for them.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     news_feed_handler_class 'Demo\Example\NewsFeed\ItemHandler'
   ```

3. [Add a phrase](../templates/add-a-phrase.md) for the entry:

   ```bash
   php cmd.php xf-make:phrase Demo/Example:demo_example_x_added_item_y \
     --text="{name} added the item {title}."
   ```

4. [Add a public template](../templates/add-a-template.md). Its name is `news_feed_item_`, your content type, an underscore and the action. The behavior's action is `insert`, so this one is `news_feed_item_demo_item_insert`:

   ```html
   <div class="contentRow-title">
       {{ phrase('demo_example_x_added_item_y', {
           'name': username_link($user, false, {'defaultname': $newsFeed.username}),
           'title': '<a href="' . link('demo-items', $content) . '">' . $content.title . '</a>'
       }) }}
   </div>

   <div class="contentRow-snippet">{{ snippet($content.message, $xf.options.newsFeedMessageSnippetLength, {'stripQuote': true}) }}</div>

   <div class="contentRow-minor"><xf:date time="{$newsFeed.event_date}" /></div>
   ```

   `$content` is the item, `$user` is the member who acted, `$newsFeed` is the entry and `$extra` is any data stored with it. XenForo adds the member's avatar.

5. Add the behavior in the entity's `getStructure()` method. The structure also needs its content type:

   ```php
   $structure->contentType = 'demo_item';
   $structure->behaviors['XF:NewsFeedPublishable'] = [
       'dateField' => 'item_date',
   ];
   ```

   `dateField` is the column that dates the entry. Without it, the entry has the current time. `userIdField` is the author's column, `user_id` by default. If guests can post, set `usernameField` to the column that holds their name.

### Publish other actions

The behavior publishes only new items. For another action, such as an update, call the [repository](../../concepts/data/entities-finders-repositories.md) and add a template for that action, here `news_feed_item_demo_item_update`:

```php
use XF\Repository\NewsFeedRepository;

$visitor = \XF::visitor();

\XF::repository(NewsFeedRepository::class)->publish(
    'demo_item',
    $item->item_id,
    'update',
    $visitor->user_id,
    $visitor->username,
    ['version' => '1.1']
);
```

An action can have up to 25 characters. The array is optional, and becomes `$extra` in the template.

If members can [react to your content](../content/add-reactions.md), XenForo publishes each reaction for you with the action `reaction`. Add the template `news_feed_item_demo_item_reaction` to show it, with `$extra.reaction_id` as the reaction's ID.

### Create an item without an entry

When your code creates items that aren't news, such as in an import, turn the behavior off before you save each one:

```php
$item->getBehavior('XF:NewsFeedPublishable')->setOption('enabled', false);
```

## Check that it worked

1. Create an item as a member, then select **What's new** at the top of the page (on a narrow screen, the lightning bolt icon) and **Latest activity**. The entry is at the top. If **Latest activity** isn't there, turn on [**Enable news feed**](../../../manual/reference/options/news-feed.md).
2. View the page as someone who can't view the item. The entry isn't there.
3. Delete the item permanently. The entry has gone.

## Undo the change

Remove the behavior from the entity first, because without a handler it stops new items from being saved. Then delete the `news_feed_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**. Delete the handler, the templates and the phrase too. Entries that are left aren't shown, and XenForo deletes them after 90 days. [Delete them when your add-on is uninstalled](./index.md#data-left-after-an-uninstall).

## Related

- [Add a "What's new" handler](./add-a-whats-new-handler.md): list your content itself, rather than what members did
- [Add an alert handler](../alerts-and-email/add-an-alert-handler.md): tell one member about something that concerns them
- [Add a reaction handler](../content/add-reactions.md)
