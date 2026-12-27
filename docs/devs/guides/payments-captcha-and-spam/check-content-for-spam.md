---
title: Check your content for spam
description: Run XenForo's spam checks on an add-on's content when it's posted, then accept, hold or refuse it.
type: how-to
covers:
  - extension-point:XF:check-content-for-spam
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

XenForo can check what new members post for spam, with the [checks that administrators turn on](../../../manual/running/spam-and-safety/spam/set-up-spam-checks.md), such as a list of banned phrases or Akismet. It doesn't check your add-on's content until you ask it to. As an add-on developer, do this for anything that members can post through your add-on. XenForo's own code does it in a `checkForSpam()` method of the [service](../data/create-a-service.md) that creates the content, and this guide does the same.

## Before you start

- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the [content type](../../concepts/data/content-types.md) `demo_item` and the text in `title` and `message`.
- [Add an approval queue handler](../moderation/add-an-approval-queue-handler.md), so that a [moderator](../../../manual/moderating/concepts/moderators.md) can approve what's held. In the `item_state` column, `moderated` means that the item is waiting for approval.
- [Create a service](../data/create-a-service.md) that posts an item. The examples add to `CreatorService` from that guide.
- To check the result, you need the **Manage options** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md) to change the spam phrases, and **View logs** to read the logs.

## Steps

1. Add this method to the service:

   ```php
   public function checkForSpam(): void
   {
       $item = $this->item;
       $visitor = \XF::visitor();

       if ($item->item_state != 'visible' || !$visitor->isSpamCheckRequired())
       {
           return;
       }

       $checker = $this->app->spam()->contentChecker();
       $checker->check($visitor, $item->title . "\n" . $item->message, [
           'content_type' => 'demo_item',
       ]);

       switch ($checker->getFinalDecision())
       {
           case 'moderated':
               $item->item_state = 'moderated';
               break;

           case 'denied':
               $checker->logSpamTrigger('demo_item', null);
               $item->error(\XF::phrase('your_content_cannot_be_submitted_try_later'));
               break;
       }
   }
   ```

   - `isSpamCheckRequired()` is `false` for administrators, moderators, members with the **Bypass spam check** [permission](../../../manual/reference/permissions/general.md), and members who have at least as many messages as the board's **Maximum messages to check for spam** option.
   - `check()` runs every check that's turned on, and `getFinalDecision()` returns the strictest result.
   - `moderated` puts the item in the approval queue instead of on the board.
   - `denied` refuses it. `error()` makes validation fail, so nothing is saved and the member sees the message. The refusal is logged here because there won't be an item to log it against.

2. In the service's `_save()` method, after the line that saves the item, store the result:

   ```php
   $checker = $this->app->spam()->contentChecker();
   $checker->logContentSpamCheck('demo_item', $this->item->item_id);
   $checker->logSpamTrigger('demo_item', $this->item->item_id);
   ```

   `contentChecker()` returns the same object as before, with its results. `logContentSpamCheck()` keeps what was sent to a service such as Akismet, for 14 days, so that a mistake can be reported. `logSpamTrigger()` adds an entry to the [spam trigger log](../../../manual/running/spam-and-safety/spam/view-the-spam-trigger-log.md) if the item was held, and does nothing if it wasn't.

3. In the controller, here `CategoryController::actionAddItem()`, call the method after you set the item's values and before `validate()`:

   ```php
   $creator->checkForSpam();

   if (!$creator->validate($errors))
   {
       return $this->error($errors);
   }

   $item = $creator->save();
   ```

   XenForo's services leave this call to the controller, so code such as an importer can create content without a check.

4. Tell the spam service when it was wrong. In the item's `_postSave()` method, report an item that a moderator approves as "ham", which means a message that isn't spam:

   ```php
   if (
       $this->isUpdate()
       && $this->isStateChanged('item_state', 'moderated') == 'leave'
       && $this->item_state == 'visible'
   )
   {
       $this->app()->container('spam.contentHamSubmitter')->submitHam('demo_item', $this->item_id);
   }
   ```

To report missed spam, [add a spam cleaner handler](../moderation/add-a-spam-cleaner-handler.md), which also removes what a spammer posted.

If members can edit their items, check those too: add the same method to the service that saves an edit, such as the one in [Add an edit history handler](../moderation/keep-edit-history.md). After saving, call only `logSpamTrigger()`. Without this, a spammer can post something harmless and change it later.

## Check that it worked

1. In the admin control panel, go to **Setup > Options > Spam management**. In **Spam phrases**, enter a made-up word and select **Manually approve**. Check that **Maximum messages to check for spam** isn't `0`.
2. As a test member with no messages, who isn't staff, post an item that contains the word. It's held, and a moderator sees it in the approval queue.
3. Go to **Logs > Spam > Spam trigger log**. The newest entry is for your item, with the phrase that matched.
4. In **Spam phrases**, select **Reject** instead, and post again. The member sees an error that starts "Your content can not be submitted."
5. Remove the word from the option.

## Undo the change

Remove the call to `checkForSpam()` and the code from steps 1, 2 and 4. Items that are already held stay in the approval queue.

## Related

- [Add a spam checker](./add-a-spam-checker.md): connect another spam service
- [Support actions before registration](../users/support-guest-actions.md): when to skip the check for a guest who's about to register
- [Save a form from a controller](../controllers-and-routes/save-a-form.md)
