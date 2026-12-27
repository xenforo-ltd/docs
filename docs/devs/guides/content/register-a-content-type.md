---
title: Register a content type
description: Give your entity a content type ID, so that XenForo's reactions, attachments, alerts, search and other shared features can work with it.
type: how-to
covers:
  - extension-point:XF:content-type
  - acp-navigation:XF:contentTypes
  - route:XF:admin:content-types
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A [content type](../../concepts/data/content-types.md) is a short ID, such as `post`, that XenForo's shared features use to refer to a kind of content. As an add-on developer, register one for each [entity](../../concepts/data/entities-finders-repositories.md) that members can react to, tag, report or find in a search. Each feature then needs a handler: a class of yours that answers the feature's questions about your content.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- [Create an entity](../data/create-an-entity.md) for the content. The examples use `Demo\Example:Item`, with the table `demo_item`, the primary key `item_id`, the author in `user_id` and a `title`.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including a page that shows one item. The examples use the public [route](../../concepts/architecture/routing.md) `demo-items`.
- Choose the ID. It can have up to 25 letters, numbers and underscores. All add-ons share one list, so start it with your add-on's name, as in `demo_item`.

## Steps

A content type has no record of its own. It exists once it has at least one field, which is a name and a value. Start with the fields that name the entity and the content, then add a handler field for each feature you want.

### Add the fields

1. Add the `entity` field, which tells XenForo which entity to load. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     entity 'Demo\Example:Item'
   ```

   The output includes `Content-type field 'demo_item:entity' created.`

2. [Add two phrases](../templates/add-a-phrase.md) that name the content, such as `demo_item` for "Item" and `demo_items` for "Items". Then add the fields that point to them:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item phrase demo_item
   php cmd.php xf-make:content-type-field Demo/Example:demo_item phrase_plural demo_items
   ```

To use the admin control panel instead, go to **Development > Execution manipulation > Content types** and select **Add content type field**. Enter the **Content type**, **Field** and **Value**, select your add-on in **Add-on**, then select **Save**. The list on that page shows every content type and its fields, including XenForo's own.

### Prepare the entity

1. Set the content type in the entity's `getStructure()` method. Put it near the top, because the methods that add relations for a feature read it:

   ```php
   $structure->contentType = 'demo_item';
   ```

2. Make sure that the entity has a `canView()` method, because most handlers call it to decide who can see the content. The example `Item` has [the one from the guide to its pages](../controllers-and-routes/build-content-pages.md#decide-who-can-see-and-edit-an-item), which checks a permission and the item's state.

3. Implement `XF\Entity\LinkableInterface`, so that XenForo can link to an item from places such as the bookmarks list:

   ```php
   use XF\Entity\LinkableInterface;

   class Item extends Entity implements LinkableInterface
   {
       public function getContentUrl(bool $canonical = false, array $extraParams = [], $hash = null)
       {
           $route = $canonical ? 'canonical:demo-items' : 'demo-items';

           return $this->app()->router('public')->buildLink($route, $this, $extraParams, $hash);
       }

       public function getContentPublicRoute()
       {
           return 'demo-items';
       }

       public function getContentTitle(string $context = '')
       {
           return $this->title;
       }

       // ...
   }
   ```

### Add a handler for each feature

Write the handler class, then add a field whose value is the class name. Each guide has the details:

| Field | Guide |
| --- | --- |
| `activity_log_handler_class` | [Add an activity log handler](../discovery/log-content-activity.md) |
| `admin_search_class` | [Add a control panel search handler](../search/add-a-control-panel-search-handler.md) |
| `alert_handler_class` | [Add an alert handler](../alerts-and-email/add-an-alert-handler.md) |
| `approval_queue_handler_class` | [Add an approval queue handler](../moderation/add-an-approval-queue-handler.md) |
| `attachment_handler_class` | [Add an attachment handler](./allow-attachments.md) |
| `bookmark_handler_class` | [Add a bookmark handler](./add-bookmarks.md) |
| `change_log_handler_class` | [Add a change log handler](../moderation/log-changes.md) |
| `content_vote_handler_class` | [Add a content vote handler](./add-voting.md) |
| `edit_history_handler_class` | [Add an edit history handler](../moderation/keep-edit-history.md) |
| `email_stop_class` | [Add an email stop handler](../alerts-and-email/add-an-email-stop-handler.md) |
| `embed_resolver_class` | [Add an embed resolver handler](./embed-your-content.md) |
| `featured_content_handler_class` | [Add a featured content handler](../discovery/add-a-featured-content-handler.md) |
| `find_new_handler_class` | [Add a "What's new" handler](../discovery/add-a-whats-new-handler.md) |
| `inline_mod_handler_class` | [Add inline moderation](../moderation/add-inline-moderation.md) |
| `log_search_class` | [Add a log search handler](../search/add-a-log-search-handler.md) |
| `moderator_handler_class` | [Add a content moderator handler](../moderation/add-a-moderator-handler.md) |
| `moderator_log_handler_class` | [Add a moderator log handler](../moderation/log-moderator-actions.md) |
| `news_feed_handler_class` | [Add a news feed handler](../discovery/add-a-news-feed-handler.md) |
| `permission_handler_class` | [Add per-content permissions](../options-and-permissions/add-content-permissions.md) |
| `poll_handler_class` | [Add a poll handler](./add-polls.md) |
| `reaction_handler_class` | [Add a reaction handler](./add-reactions.md) |
| `report_handler_class` | [Add a report handler](../moderation/add-reports.md) |
| `search_handler_class` | [Add a search handler](../search/make-content-searchable.md) |
| `sitemap_handler_class` | [Add a sitemap handler](../discovery/add-a-sitemap-handler.md) |
| `spam_handler_class` | [Add a spam cleaner handler](../moderation/add-a-spam-cleaner-handler.md) |
| `stats_handler_class` | [Add a statistics handler](../discovery/add-a-stats-handler.md) |
| `tag_handler_class` | [Add a tag handler](./add-tags.md) |
| `trending_content_handler_class` | [Add a trending content handler](../discovery/add-a-trending-content-handler.md) |
| `warning_handler_class` | [Add a warning handler](../moderation/add-warnings.md) |
| `webhook_handler_class` | [Add webhook events for your content](../api-and-webhooks/add-webhook-events.md) |

### Clean up when your add-on is uninstalled

The shared features keep their data in XenForo's own tables, so dropping `demo_item` doesn't remove it. In an uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), pass your content types to this helper:

```php
$this->uninstallContentTypeData(['demo_item']);
```

It deletes your content's alerts, bookmarks, news feed entries, polls, reactions, reports, tags and moderation records, and marks its attachments for deletion. It doesn't delete the answers and votes in those polls, or content votes. [Add a content vote handler](./add-voting.md) shows how to delete content votes.

## Check that it worked

Run this from code in your add-on, such as a [CLI command](../jobs-and-commands/add-a-cli-command.md), with the ID of an item that exists:

```php
$item = \XF::app()->findByContentType('demo_item', 1);

echo $item->getContentUrl(true);
echo \XF::app()->getContentTypePhrase('demo_item');
```

It prints the item's full URL and the phrase that names it. If the `entity` field is missing, `findByContentType()` throws an error that says the content type must define an `entity` value.

## Undo the change

Remove what uses the content type before the content type itself. A [behavior](../../concepts/data/entity-behaviors.md) such as `XF:Reactable` causes an error when an item is hidden or restored, if its handler field is gone.

1. Remove the behaviors, traits, links and controller actions that the features added to your code.
2. Go to **Development > Execution manipulation > Content types**, select each field, then select **Delete** and confirm.
3. Remove `$structure->contentType` from the entity, and delete the handler classes.

## Related

- [Content features](./index.md): what each of the features in this section adds
- [Content types and content type handlers](../../concepts/data/content-types.md): how XenForo finds your handlers
- [Generate code with xf-make](../development-tools/generate-code-with-xf-make.md)
