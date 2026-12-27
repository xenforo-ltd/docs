---
title: Add a moderator log handler
description: Record moderator actions on an add-on's content in the moderator log.
type: how-to
covers:
  - extension-point:XF:moderator-log-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

The [moderator log](../../../manual/running/system/logs-and-maintenance/view-the-moderator-log.md) shows administrators what each [moderator](../../../manual/moderating/concepts/moderators.md) has done, such as editing or deleting a member's post. As an add-on developer, add a [handler](../../concepts/data/content-types.md) so that it includes what moderators do to your content.

The handler turns a change to an [entity](../../concepts/data/entities-finders-repositories.md), such as a new title, into a named action. XenForo stores the action with the moderator, the date and their IP address.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register](../content/register-a-content-type.md) its [content type](../../concepts/data/content-types.md). The examples use the entity `Demo\Example:Item` with the content type `demo_item`. It has the columns `item_id`, `title`, `message`, `user_id`, `username` and `item_state`, which is its [approval state](./add-an-approval-queue-handler.md).
- To check the result, you need the **View logs** admin permission.

## Steps

1. Create the handler:

   ```php
   <?php

   namespace Demo\Example\ModeratorLog;

   use XF\Entity\ModeratorLog;
   use XF\Entity\User;
   use XF\ModeratorLog\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       public function isLoggable(Entity $content, $action, User $actor)
       {
           if (($action == 'edit' || $action == 'title') && $actor->user_id == $content->user_id)
           {
               return false;
           }

           return parent::isLoggable($content, $action, $actor);
       }

       protected function getLogActionForChange(Entity $content, $field, $newValue, $oldValue)
       {
           switch ($field)
           {
               case 'message':
                   return 'edit';

               case 'title':
                   return ['title', ['old' => $oldValue]];

               case 'item_state':
                   if ($newValue == 'visible')
                   {
                       return $oldValue == 'moderated' ? 'approve' : 'undelete';
                   }

                   return $newValue == 'deleted' ? 'delete_soft' : 'unapprove';
           }

           return false;
       }

       protected function setupLogEntityContent(ModeratorLog $log, Entity $content)
       {
           $log->content_user_id = $content->user_id;
           $log->content_username = $content->username;
           $log->content_title = $content->title;
           $log->content_url = \XF::app()->router('public')->buildLink('nopath:demo-items', $content);
           $log->discussion_content_type = 'demo_item';
           $log->discussion_content_id = $content->item_id;
       }
   }
   ```

   - `getLogActionForChange()` is called for each column that changed. Return the name of the action, up to 25 characters, or `false` to log nothing. To store details with it, return an array of the name and the details.
   - `isLoggable()` leaves out moderators' edits to their own items.
   - `setupLogEntityContent()` copies what the log shows, so that an entry still makes sense after the item is deleted. The two `discussion_` columns are required. They name what the content belongs to, as a post belongs to a thread. If it doesn't belong to anything, use the content itself.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     moderator_log_handler_class 'Demo\Example\ModeratorLog\ItemHandler'
   ```

3. [Add a phrase](../templates/add-a-phrase.md) for each action. Its name is `mod_log.`, your content type, an underscore and the action. The details you stored are the phrase's parameters:

   ```bash
   php cmd.php xf-make:phrase Demo/Example:mod_log.demo_item_edit --text="Item edited"
   php cmd.php xf-make:phrase Demo/Example:mod_log.demo_item_title --text="Item title edited from '{old}'"
   ```

   This handler also needs phrases for `approve`, `unapprove`, `delete_soft` and `undelete`, and for `delete_hard` in step 5.

4. In the entity's `getStructure()` method, add an option that lets your code turn logging off:

   ```php
   $structure->options['log_moderator'] = true;
   ```

5. Call the logger from the entity. If it already has these methods, add the code at the end of each:

   ```php
   protected function _postSave()
   {
       if ($this->isUpdate() && $this->getOption('log_moderator'))
       {
           $this->app()->logger()->logModeratorChanges('demo_item', $this);
       }
   }

   protected function _postDelete()
   {
       if ($this->getOption('log_moderator'))
       {
           $this->app()->logger()->logModeratorAction('demo_item', $this, 'delete_hard');
       }
   }
   ```

   `logModeratorChanges()` passes every changed column to your handler. `logModeratorAction()` logs an action that isn't a change to a column. Its optional fourth argument is an array of details.

You don't have to check who made the change: XenForo logs it only if the [visitor](../../concepts/architecture/visitor.md) is a moderator. When your code changes an item for another reason, such as in a cleanup job, turn logging off first:

```php
$item->setOption('log_moderator', false);
```

## Check that it worked

1. As a moderator, change the title of another member's item. An administrator who isn't also a moderator isn't logged.
2. Go to **Logs > Users > Moderator log**. The entry shows your phrase with the old title, the item's title, the moderator and the date.

If the entry shows a phrase name such as `mod_log.demo_item_title` instead, that phrase is missing.

## Undo the change

Remove the logger calls from the entity first, because logging a content type without a handler causes an error. Then delete the `moderator_log_handler_class` field at **Development > Execution manipulation > Content types**, the phrases and the class.

Entries that were already logged stay in the log, with the content type and the action in place of your phrase. [Remove them when your add-on is uninstalled](./index.md#data-left-after-an-uninstall).

## Related

- [Add a change log handler](./log-changes.md): record the old and new values of any column, whoever changes it
- [Add an edit history handler](./keep-edit-history.md): keep earlier versions of a text
- [Soft-delete and restore your content](./soft-delete-content.md): store the reason for a deletion
