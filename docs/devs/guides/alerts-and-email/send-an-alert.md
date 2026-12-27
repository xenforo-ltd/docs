---
title: Send an alert from code
description: Send an alert to a user about content with the user alert repository, and remove alerts when the content goes away.
type: how-to
covers:
  - extension-point:XF:send-alert
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Send an [alert](../../../manual/using/notifications/read-your-alerts.md) when your add-on needs to tell one member about something, such as a moderator marking their item as complete. As an add-on developer, you do this with the user alert [repository](../../concepts/data/entities-finders-repositories.md), a XenForo class that also respects the member's alert preferences. To alert everyone who watches something, [use a notifier service](./notify-watchers.md) instead.

## Before you start

- [Add an alert handler](./add-an-alert-handler.md) for your [content type](../../concepts/data/content-types.md), with a [template](../templates/add-a-template.md) for the action. The examples use the content type `demo_item` and the action `complete`, so the template is `alert_demo_item_complete`.
- The example [entity](../data/create-an-entity.md), `Demo\Example:Item`, has the primary key `item_id`, the author's ID in `user_id` and a `User` relation to the author.

## Steps

### Send the alert

Call `alertFromUser()` where the event happens, after the content is saved:

```php
use XF\Repository\UserAlertRepository;

$author = $item->User;
$visitor = \XF::visitor();

if ($author && $author->user_id != $visitor->user_id)
{
    $alertRepo = \XF::repository(UserAlertRepository::class);
    $alertRepo->alertFromUser($author, $visitor, 'demo_item', $item->item_id, 'complete', [
        'note' => $note,
    ]);
}
```

The arguments are the recipient, the member who caused the alert, the content type, the content ID and the action. The array is optional: its values are in the template as `$extra`, such as `{$extra.note}`. If nobody caused the alert, pass `null` as the second argument.

The method returns `false`, and sends nothing, if the recipient is banned, ignores the sender or has turned off this kind of alert. It doesn't check two things:

- **Whether the sender is the recipient.** Check that yourself, as the example does.

- **Whether the recipient can view the content.** The handler hides the alert if they can't, but it's still stored. If that's likely, check first:

  ```php
  $canView = \XF::asVisitor($author, function () use ($item)
  {
      return $item->canView();
  });
  ```

### Send an alert that isn't about your content

For a message about the member's own account, such as "Your export is ready", use XenForo's content type `user` with the member's own ID. Name your add-on in the options, so that the alert is hidden while the add-on is disabled:

```php
$alertRepo->alertFromUser($user, null, 'user', $user->user_id, 'demo_example_export', [], [
    'dependsOnAddOnId' => 'Demo/Example',
]);
```

The template is `alert_user_demo_example_export`. Start the action with something unique, because every add-on shares this content type.

### Mark the alert as read

By default, an alert counts as read once the member sees it in their list. To keep it unread until they open the content, pass `'autoRead' => false` in the options. The options are the seventh argument of `alertFromUser()`, after the array for `$extra`, as in the previous example. Then mark it as read in the [controller](../controllers-and-routes/add-a-public-page.md) action that shows the item:

```php
use XF\Repository\UserAlertRepository;

$this->repository(UserAlertRepository::class)
    ->markUserAlertsReadForContent('demo_item', $item->item_id);
```

### Remove alerts that no longer apply

1. Delete all alerts about an item when it's permanently deleted, in the entity's `_postDelete()` method:

   ```php
   use XF\Repository\UserAlertRepository;

   protected function _postDelete()
   {
       $this->repository(UserAlertRepository::class)
           ->fastDeleteAlertsForContent('demo_item', $this->item_id);
   }
   ```

2. If someone can take back the action, delete that one kind of alert. This removes the alerts that `$user` caused by completing the item:

   ```php
   $alertRepo->fastDeleteAlertsFromUser($user->user_id, 'demo_item', $item->item_id, 'complete');
   ```

   To delete by recipient instead, use `fastDeleteAlertsToUser()`, with the recipient's ID as the first argument.

3. In an uninstall step of your [Setup class](../add-ons/write-a-setup-class.md), delete everything stored for the content type in XenForo's shared tables, including alerts:

   ```php
   $this->uninstallContentTypeData(['demo_item']);
   ```

## Check that it worked

1. As one member, cause the event for another member's item.
2. Log in as the other member. The bell shows a new alert, with your text.
3. Delete that test item permanently. The alert is gone.

If no alert arrives, check on the recipient's **Preferences** page that they haven't turned that kind off.

## Undo the change

Remove the call. To take back alerts you've already sent, use the `fastDeleteAlerts` methods above.

## Related

- [Notify users watching your content](./notify-watchers.md)
- [Send an email](./send-an-email.md)
- [Send an alert to members](../../../manual/running/communication-and-seo/communication/send-an-alert.md): send a one-off alert from the admin control panel, without code
