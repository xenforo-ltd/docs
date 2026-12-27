---
title: Add webhook events for your content
description: Let administrators send webhooks when an add-on's content is created, updated or deleted, with a webhook handler, the `Webhook` behavior and a payload.
type: how-to
covers:
  - extension-point:XF:webhook-event
replaces:
  - /devs/advanced-concepts/webhooks-and-events
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A [webhook](../../../manual/running/communication-and-seo/integrations/index.md#webhooks) is a request that XenForo sends to another service when something happens on the board. As an add-on developer, add events for your content so that administrators can [create webhooks](../../../manual/running/communication-and-seo/integrations/create-a-webhook.md) for it, as they can for threads and members.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](../content/register-a-content-type.md), with the `phrase_plural` field. The examples use `Demo\Example:Item` and `demo_item`. The entity's ID must be a number.
- [Choose the fields the API returns](./return-api-results.md) for the entity, even if your add-on has no API. A webhook sends the same fields.
- To create a webhook and check your work, you need to be an administrator with the **Manage webhooks** admin permission.

## Steps

1. Check what the entity's `setupApiResultData()` method sends in a webhook, because webhooks ignore permissions. Including a `User` relation sends the member's email address, custom fields and account preferences. If the service needs only a name, leave the relation out. The `username` column still has the name:

   ```php
   use XF\Api\Result\EntityResult;

   // In setupApiResultData():
   if ($result->getResultType() === EntityResult::TYPE_WEBHOOK)
   {
       $result->skipRelation('User');
   }
   ```

2. Create the handler, `src/addons/Demo/Example/Webhook/Event/ItemHandler.php`:

   ```php
   <?php

   namespace Demo\Example\Webhook\Event;

   use XF\Webhook\Event\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
   }
   ```

   An empty class is enough for the three standard events: `insert`, `update` and `delete`.

3. Register it for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     webhook_handler_class 'Demo\Example\Webhook\Event\ItemHandler'
   ```

4. In the entity's `getStructure()` method, add the [behavior](../../concepts/data/entity-behaviors.md) that sends the events. It needs the content type:

   ```php
   $structure->contentType = 'demo_item';
   $structure->behaviors['XF:Webhook'] = [];
   ```

The behavior runs each time an item is saved or deleted through its entity, even if a save changed nothing. Direct database queries and `fastUpdate()` don't send anything. To save an item without sending an event, for example in an import, turn the behavior off for that object:

```php
$item->getBehavior(\XF\Behavior\Webhook::class)->setOption('enabled', false);
```

### Events from other features

If your content type also has a handler for one of these features, its events appear in the list and are sent without any more code:

| Feature | Events |
| --- | --- |
| [Reactions](../content/add-reactions.md) | `react`, `unreact` |
| [Votes](../content/add-voting.md) | `upvote`, `downvote` |
| [Bookmarks](../content/add-bookmarks.md) | `bookmark` |
| [Polls](../content/add-polls.md) | `poll_vote` |
| [Reports](../moderation/add-reports.md) | `report`, unless the board has **Send reports into forum** set |
| [Warnings](../moderation/add-warnings.md) | `warn` |
| [Featured content](../discovery/add-a-featured-content-handler.md) | `feature`, `unfeature` |

### Add an event of your own

1. In the handler, add the event to the list. You can also describe it. Administrators see the description beside the event's name. [Add the phrase](../templates/add-a-phrase.md) that it uses:

   ```php
   public function getEvents(): array
   {
       return array_merge(parent::getEvents(), ['publish']);
   }

   public function getEventHint(string $event): string
   {
       if ($event === 'publish')
       {
           return \XF::phrase('demo_example_when_an_item_is_published')->render();
       }

       return parent::getEventHint($event);
   }
   ```

2. Where the event happens, such as in a [service](../data/create-a-service.md), queue it:

   ```php
   use XF\Repository\WebhookRepository;

   \XF::repository(WebhookRepository::class)->queueWebhook(
       'demo_item',
       $item->item_id,
       'publish',
       $item
   );
   ```

   In place of the entity, you can pass an array of the data to send. A fifth argument, also an array, adds to the data.

An event that isn't in the list is still sent, but only to webhooks that are set to **Send all events**.

## Check that it worked

1. Go to **Setup > Service providers > Webhooks** and select **Add webhook**. Your content type has its own section, with your events.

2. Enter a **Title** and, in **Target URL**, the URL of a server that shows you the requests it receives. Choose **Send all events** in your section, and select **Save**.

3. Create an item. The webhook is sent by a [job](../../concepts/data/job-queue.md). To run it now, use `php cmd.php xf:run-jobs` in the board's root directory. The request's body looks like this, shortened:

   ```json
   {
       "content_type": "demo_item",
       "event": "insert",
       "content_id": 5,
       "data": {
           "category_id": 1,
           "item_id": 5,
           "title": "My first item",
           "user_id": 2,
           "username": "Alex"
       }
   }
   ```

Test this with a webhook that's turned on. XenForo prepares the data only when an active webhook covers the content type, so until then a mistake in `setupApiResultData()` doesn't show. Once a webhook is active, the mistake stops the item from being saved.

## Undo the change

Remove the behavior and any `queueWebhook()` calls first. Then delete the `webhook_handler_class` field at **Development > Execution manipulation > Content types**, and the class.

## Related

- [Add webhook criteria](./add-webhook-criteria.md): let administrators choose which items to send
- [Receive webhooks](../../rest-api/receive-webhooks.md): the headers, and how to check the secret
- [Content types and content type handlers](../../concepts/data/content-types.md)
