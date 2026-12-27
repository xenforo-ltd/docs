---
title: Add a spam cleaner handler
description: Remove what a spammer posted in your add-on when a moderator runs the spam cleaner, and bring it back if they undo it.
type: how-to
covers:
  - extension-point:XF:spam-cleaner-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

The spam cleaner is the tool moderators use to [clean up a spammer](../../../manual/moderating/members/clean-up-a-spammer.md): in one step, it can ban the member and remove everything they posted. It leaves your add-on's content alone unless you add a spam cleaner handler. As an add-on developer, add one so that the content members create in your add-on is removed too, and comes back when an administrator [undoes the action](../../../manual/running/spam-and-safety/spam/undo-a-spam-cleaner-action.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item`, the primary key `item_id` and the author's ID in `user_id`.
- [Create a finder](../data/create-a-finder.md) for the content. The examples use `Demo\Example:Item`'s finder, `ItemFinder`.
- [Add soft deletion](./soft-delete-content.md). The handler uses its `softDelete()` method and `item_state` column. Without soft deletion, the spam cleaner can only delete the content permanently.

## Steps

1. Create a class that extends `XF\Spam\Cleaner\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Spam\Cleaner;

   use Demo\Example\Finder\ItemFinder;
   use XF\Spam\Cleaner\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function canCleanUp(array $options = [])
       {
           return !empty($options['delete_messages']);
       }

       public function cleanUp(array &$log, &$error = null)
       {
           $app = \XF::app();

           $items = $app->finder(ItemFinder::class)
               ->where('user_id', $this->user->user_id)
               ->fetch();

           if (!$items->count())
           {
               return true;
           }

           $app->container('spam.contentSubmitter')->submitSpam('demo_item', $items->keys());

           $deleteType = $app->options()->spamMessageAction == 'delete' ? 'hard' : 'soft';
           $itemIds = [];

           foreach ($items AS $itemId => $item)
           {
               if ($deleteType == 'hard')
               {
                   $item->delete();
               }
               else if ($item->softDelete())
               {
                   $itemIds[] = $itemId;
               }
           }

           $log['demo_item'] = [
               'deleteType' => $deleteType,
               'itemIds' => $itemIds,
           ];

           return true;
       }

       public function restore(array $log, &$error = null)
       {
           if ($log['deleteType'] == 'soft' && $log['itemIds'])
           {
               $items = \XF::app()->finder(ItemFinder::class)
                   ->where('item_id', $log['itemIds'])
                   ->fetch();

               foreach ($items AS $item)
               {
                   $item->item_state = 'visible';
                   $item->save();
               }
           }

           return true;
       }
   }
   ```

   - `canCleanUp()` ties your content to a choice on the spam cleaner form: `delete_messages` for **Delete spammer's messages**, or `action_threads` for **Delete spammer's threads** (**Move spammer's threads** if the board moves them). A handler can't add a choice of its own.
   - `submitSpam()` reports the items to a spam-checking service, such as Akismet, if your add-on [checked them for spam](../payments-captcha-and-spam/check-content-for-spam.md) when they were posted.
   - `spamMessageAction` is the administrator's choice in the [**Spam cleaner message action**](../../../manual/reference/options/spam-management.md) option: remove from public view, or delete permanently.
   - The key you set in `$log` must be your content type. XenForo passes that part of the log to `restore()`. The example logs only the items it hid, so that undoing doesn't bring back an item that was already deleted.

   If the cleanup can't go ahead, set `$error` and return `false`. That cancels the whole run for all content types, so return `true` when there's nothing to do.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     spam_handler_class 'Demo\Example\Spam\Cleaner\ItemHandler'
   ```

3. To let moderators start the spam cleaner from your content, add a link in the [template](../../../manual/concepts/styles-and-languages/templates.md) that shows the item. This needs a `User` relation to the author:

   ```html
   <xf:if is="$xf.visitor.canCleanSpam() AND $item.User AND $item.User.isPossibleSpammer()">
       <a href="{{ link('spam-cleaner', $item.User) }}" data-xf-click="overlay">{{ phrase('spam') }}</a>
   </xf:if>
   ```

If your entity logs moderator actions through a `log_moderator` option, as XenForo's own entities do, turn that off with `$item->setOption('log_moderator', false)` before each change. The spam cleaner adds one entry of its own for the whole run.

## Check that it worked

Use a test board. If **Spam cleaner message action** is set to **Permanently delete**, the items are erased in step 3 and can't be restored.

1. Create a member and post two items as them. Soft-delete one.
2. As a moderator with the **Use the spam cleaner** permission, select **Spam** (the link from step 3) on the other item. If there's no link, the member doesn't meet the [spam cleaner's criteria](../../../manual/running/spam-and-safety/spam/configure-the-spam-cleaner.md).
3. Select **Delete spammer's messages**, clear the other choices, then select **Clean**. The item is removed.
4. As an administrator with the **View logs** admin permission, go to **Logs > Spam > Spam cleaner log** in the admin control panel, select **Restore** next to the entry and confirm. The item you didn't delete yourself is back, and the other is still deleted.

## Undo the change

Delete the `spam_handler_class` field at **Development > Execution manipulation > Content types**, the handler and the link. The spam cleaner then leaves your content alone. Restoring an earlier run no longer brings your items back, so do that first if you need to.

## Related

- [Soft-delete and restore your content](./soft-delete-content.md)
- [Check your content for spam](../payments-captcha-and-spam/check-content-for-spam.md) as it's posted
- [Configure the spam cleaner](../../../manual/running/spam-and-safety/spam/configure-the-spam-cleaner.md)
- [Add a report handler](./add-reports.md)
