---
title: Add an approval queue handler
description: Put an add-on's moderated content in the approval queue with actions to approve or reject it.
type: how-to
covers:
  - extension-point:XF:approval-queue-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The [approval queue](../../../manual/moderating/approvals/index.md) lists content that's hidden until a [moderator](../../../manual/moderating/concepts/moderators.md) approves it. As an add-on developer, support it when members can post content through your add-on, so that administrators can hold posts from people they don't trust yet.

Your [entity](../../concepts/data/entities-finders-repositories.md) needs a state that marks an item as waiting, and code that adds it to the queue and removes it. The [handler](../../concepts/data/content-types.md), a class that you write, shows the item in the queue and carries out the moderator's decision.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) and [register](../content/register-a-content-type.md) its [content type](../../concepts/data/content-types.md). The examples use the entity `Demo\Example:Item` with the content type `demo_item`. It has the columns `item_id`, `title`, `message`, `user_id`, `username` and `item_date`, and a `User` relation.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md). This guide continues from the `canView()` method and the finder there. The examples use the route `demo-items`.
- [Create a service](../data/create-a-service.md) that creates an item. The examples use `CreatorService`.
- [Add the permissions](../options-and-permissions/add-a-permission.md) `viewModerated` and `approveUnapprove`. The examples use the permission group `demoExample`.

## Steps

### Give your content a state

1. The example `Item` already has the column `item_state`. If your own entity doesn't have a state yet, [add a column](../add-ons/create-database-tables.md) for it to your table.

2. In the entity's `getStructure()` method, add the column if it isn't there, and a relation to the queue. `moderated` is XenForo's word for content that's waiting for approval, and `deleted` is for [soft-deleted content](./soft-delete-content.md):

   ```php
   $structure->columns['item_state'] = [
       'type' => self::STR,
       'default' => 'visible',
       'allowedValues' => ['visible', 'moderated', 'deleted'],
   ];
   $structure->relations['ApprovalQueue'] = [
       'entity' => 'XF:ApprovalQueue',
       'type' => self::TO_ONE,
       'conditions' => [
           ['content_type', '=', 'demo_item'],
           ['content_id', '=', '$item_id'],
       ],
       'primary' => true,
   ];
   ```

3. In the entity, keep the queue in step with the state. If it already has these methods, add the code to them:

   ```php
   protected function _postSave()
   {
       $approvalChange = $this->isStateChanged('item_state', 'moderated');

       if ($approvalChange == 'enter')
       {
           $approvalQueue = $this->getRelationOrDefault('ApprovalQueue', false);
           $approvalQueue->content_date = $this->item_date;
           $approvalQueue->save();
       }
       else if ($approvalChange == 'leave' && $this->ApprovalQueue)
       {
           $this->ApprovalQueue->delete();
       }
   }

   protected function _postDelete()
   {
       if ($this->item_state == 'moderated' && $this->ApprovalQueue)
       {
           $this->ApprovalQueue->delete();
       }
   }
   ```

4. Add a check for who can approve an item, and a method that chooses the state of a new one:

   ```php
   public function canApproveUnapprove(&$error = null)
   {
       $visitor = \XF::visitor();

       return $visitor->user_id
           && $visitor->hasPermission('demoExample', 'approveUnapprove');
   }

   public function getNewContentState()
   {
       if ($this->canApproveUnapprove())
       {
           return 'visible';
       }

       return \XF::visitor()->hasPermission('general', 'submitWithoutApproval')
           ? 'visible'
           : 'moderated';
   }
   ```

   `submitWithoutApproval` is XenForo's own **Submit content without approval** permission.

   [The `canView()` method of the example](../controllers-and-routes/build-content-pages.md#decide-who-can-see-and-edit-an-item) already hides a waiting item from everyone except its author and those with the `viewModerated` permission, and `applyVisibilityChecks()` does the same for lists. Your own entity and [finder](../data/create-a-finder.md) need the same rule.

5. Set the state of each new item. In the example, add this line at the end of the constructor of `CreatorService`, after the lines that set the author:

   ```php
   $this->item->item_state = $this->item->getNewContentState();
   ```

### Create the handler

1. Create the class:

   ```php
   <?php

   namespace Demo\Example\ApprovalQueue;

   use Demo\Example\Entity\Item;
   use XF\ApprovalQueue\AbstractHandler;
   use XF\Mvc\Entity\Entity;

   class ItemHandler extends AbstractHandler
   {
       protected function canActionContent(Entity $content, &$error = null)
       {
           return $content->canApproveUnapprove($error);
       }

       public function actionApprove(Item $item)
       {
           $this->quickUpdate($item, 'item_state', 'visible');
       }

       public function actionDelete(Item $item)
       {
           $this->quickUpdate($item, 'item_state', 'deleted');
       }

       public function actionSpamClean(Item $item)
       {
           if ($item->User)
           {
               $this->_spamCleanInternal($item->User);
           }
       }

       public function getEntityWith()
       {
           return ['Category', 'User'];
       }
   }
   ```

   A moderator sees an item only if the entity's `canView()` and this `canActionContent()` both return `true`. If your content can't be soft-deleted, call `$item->delete()` in `actionDelete()` instead.

   The queue offers **Do nothing**, **Approve** and **Delete**. It adds **Spam clean** if the handler has an `actionSpamClean()` method, the author looks like a possible spammer and the moderator can clean spam. To offer another choice, add it to the array that `getDefaultActions()` returns, and write a matching method: the key `send_back` calls `actionSendBack()`.

2. Register the handler for your content type. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     approval_queue_handler_class 'Demo\Example\ApprovalQueue\ItemHandler'
   ```

3. [Add a public template](../templates/add-a-template.md) that shows the item in the queue. Its name must be `approval_item_` followed by your content type, here `approval_item_demo_item`:

   ```html
   <xf:set var="$messageHtml">
       <h4 class="message-title"><a href="{{ link('demo-items', $content) }}">{$content.title}</a></h4>
       {{ bb_code($content.message, 'demo_item', $content) }}
   </xf:set>

   <xf:macro id="approval_queue_macros::item_message_type"
       arg-content="{$content}"
       arg-contentDate="{$content.item_date}"
       arg-user="{$content.User}"
       arg-messageHtml="{$messageHtml}"
       arg-typePhraseHtml="{{ phrase('demo_example_item') }}"
       arg-spamDetails="{$spamDetails}"
       arg-unapprovedItem="{$unapprovedItem}"
       arg-handler="{$handler}" />
   ```

   The macro lays the item out like a post and adds the choices. It prints the arguments whose names end in `Html` without escaping them, so don't pass a member's text, such as `$content.title`, straight to one. Inside `<xf:set>`, the title is escaped as usual. [Add the phrase](../templates/add-a-phrase.md) `demo_example_item`, such as "Item".

4. To email moderators who have [asked to hear about held content](../../../manual/moderating/basics/moderator-email-notifications.md), implement `XF\Entity\LinkableInterface` in your entity. Its `getContentTitle()` and `getContentUrl()` methods give the email a title and a link, and `getContentPublicRoute()` returns the name of your public route. Without it, XenForo sends no email.

## Check that it worked

1. Go to **Groups & permissions > Permissions > User group permissions**. Set **Submit content without approval** to **No** for every [user group](../../../manual/concepts/groups-and-permissions/user-groups.md) that a test member belongs to.
2. As the test member, create an item. Log out, and check that you can't see it.
3. As a moderator who has your `viewModerated` and `approveUnapprove` permissions, [open the approval queue](../../../manual/moderating/approvals/approval-queue.md). The item is listed. An administrator who isn't also a moderator can't open the queue.
4. Select **Approve**, then **Save**. The item leaves the queue, and guests who have your `view` permission can see it.

Set the permission back when you've finished.

## Undo the change

Approve or delete every item that's waiting first. Without the handler, the queue doesn't show them, so they'd stay hidden. Then remove the state code from your entity, delete the `approval_queue_handler_class` field at **Development > Execution manipulation > Content types**, and delete the template and the class.

## Related

- [Check your content for spam](../payments-captcha-and-spam/check-content-for-spam.md): hold suspicious content for approval
- [Add inline moderation](./add-inline-moderation.md): approve several items from your own list
- [Soft-delete and restore your content](./soft-delete-content.md): the `deleted` state
- [Add a moderator log handler](./log-moderator-actions.md): record who approved an item
- [Data left after an uninstall](./index.md#data-left-after-an-uninstall): remove queue entries with your add-on
