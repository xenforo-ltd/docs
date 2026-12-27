---
title: Add an activity log handler
description: Record views, replies, reactions and votes on an add-on's content for trending content with an activity log handler and the `ActivityLoggable` behavior.
type: how-to
covers:
  - extension-point:XF:activity-log-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

The activity log counts the views, replies, reactions and votes that each piece of content gets each day. XenForo uses it to work out [trending content](../../../manual/using/finding-content/trending-content.md). As an add-on developer, log your content's activity if you want to [add a trending content handler](./add-a-trending-content-handler.md): the log has no other use in XenForo.

XenForo logs [reactions](../content/add-reactions.md) and [votes](../content/add-voting.md) for you once the handler exists. Your code logs the views and replies.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register its content type](../content/register-a-content-type.md). The examples use the [entity](../../concepts/data/entities-finders-repositories.md) `Demo\Example:Item` with the content type `demo_item`. Members reply with `Demo\Example:Comment`, which has the table `demo_comment` and the columns `item_id`, `comment_date` and `comment_state`.
- Implement `ContainableInterface` and `DatableInterface` in the entity. See [Interfaces your entity needs](./index.md#interfaces-your-entity-needs).
- Check that **Activity log length** isn't `0`. In the admin control panel, go to [**Setup > Options > Logging options**](../../../manual/reference/options/logging.md). It's the number of days to keep, 30 by default, and `0` turns the log off. It's an [advanced option](../../../manual/running/system/admin-control-panel/show-advanced-options.md).

## Steps

1. Create the handler in `ActivityLog/ItemHandler.php` in your add-on's directory. `getReplyMetrics()` counts the replies for each day from your own table, for when the log has to be [rebuilt](#rebuild-the-log):

   ```php
   <?php

   namespace Demo\Example\ActivityLog;

   use XF\ActivityLog\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       protected function getReplyMetrics(Entity $content): array
       {
           return $this->getReplyMetricsSimple(
               'demo_comment',
               'comment_date',
               'item_id = ? AND comment_state = ?',
               [$content->item_id, 'visible']
           );
       }
   }
   ```

   If your content has no container, such as a category, also override `getContentContainerIdColumn()` to return `''` and `getContentContainerId()` to return `0`.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     activity_log_handler_class 'Demo\Example\ActivityLog\ItemHandler'
   ```

3. Add the [behavior](../../concepts/data/entity-behaviors.md) in the entity's `getStructure()` method. It updates the log when an item moves to another container, and clears it when the item is deleted:

   ```php
   $structure->contentType = 'demo_item';
   $structure->behaviors['XF:ActivityLoggable'] = [];
   ```

4. Log each reply where your code updates the item's reply count. Log `1` when a reply becomes visible, and `-1` when a visible reply is deleted or hidden:

   ```php
   use XF\Repository\ActivityLogRepository;

   $activityLogRepo = \XF::repository(ActivityLogRepository::class);
   $activityLogRepo->log($item, $comment->comment_date, ['reply_count' => 1]);
   ```

   Pass the reply's own date both times, not the current time, so that the `-1` cancels the `1` on the same day.

5. Log each view in the controller action that shows the item:

   ```php
   if ($this->isContentViewCounted())
   {
       $activityLogRepo = $this->repository(ActivityLogRepository::class);
       $activityLogRepo->log($item, \XF::$time, ['view_count' => 1]);
   }
   ```

   This writes to the database on every page view. For busy content, do what XenForo does for threads: count views in a small table of your own, and add them to the log from a [cron entry](../jobs-and-commands/add-a-cron-entry.md):

   ```php
   $activityLogRepo->bulkLog('demo_item', [
       [
           'log_date' => \XF::$time,
           'content_id' => $itemId,
           'content_date' => $itemDate,
           'content_container_id' => $categoryId,
           'view_count' => $views,
       ],
       // one array for each item
   ]);
   ```

### Log reactions to a first message

If members react to a separate entity, such as an item's first message, its reactions belong to that entity's content type and don't reach the item. Give that content type a handler that passes them on:

```php
<?php

namespace Demo\Example\ActivityLog;

use XF\ActivityLog\AbstractShimHandler;
use XF\Mvc\Entity\Entity;

class MessageHandler extends AbstractShimHandler
{
    public function log(Entity $content, int $logDate, array $values, bool $increment): void
    {
        if ($content->isFirstMessage() && $content->Item)
        {
            $this->getActivityLogRepo()->log($content->Item, $logDate, $values, $increment);
        }
    }
}
```

Register it in the `activity_log_handler_class` field of the message's content type, as in step 2. `isFirstMessage()` stands for your own check. `AbstractShimHandler` ignores everything you don't override, so the message itself is never logged. In the item's handler, override `getReactionMetrics()` too, and return `parent::getReactionMetrics($content->FirstMessage)`.

### Rebuild the log

Do this when your code moves or merges replies, or to fill in the log for content that's older than the handler. Each call replaces the item's figures of that kind with a new count, as far back as the log goes:

```php
$activityLogRepo->rebuildReplyMetrics($item);
$activityLogRepo->rebuildReactionMetrics($item);
$activityLogRepo->rebuildVoteMetrics($item);
```

For many items, [use a job](../jobs-and-commands/create-a-job.md). Views can't be rebuilt.

## Check that it worked

View an item, then reply to it and react to it. Look in the `xf_content_activity_log` table in your database for rows with the content type `demo_item`. There's one row for each item and day, dated in UTC, and its counts go up with each action. Delete the reply: `reply_count` goes down again.

## Undo the change

Remove the behavior and the calls that log views and replies. Then delete the `activity_log_handler_class` field in the admin control panel at **Development > Execution manipulation > Content types**, and the handler. XenForo deletes the rows that are left when they're older than **Activity log length**.

## Related

- [Add a trending content handler](./add-a-trending-content-handler.md): the next step, which shows the content with the most activity
- [Browse trending content](../../../manual/using/finding-content/trending-content.md): what visitors see
- [Create an entity behavior](../data/create-a-behavior.md)
