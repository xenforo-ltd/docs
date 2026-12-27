---
title: Notify users watching your content
description: Send alerts and emails to users watching an add-on's content when something new is posted, with a notifier service.
type: how-to
covers:
  - extension-point:XF:watch-notifier
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Members can [watch](../../../manual/using/notifications/watch-a-forum.md) a forum to hear about new threads. As an add-on developer, you can offer the same for your own content, such as new items in a category. A notifier [service](../data/create-a-service.md) sends the alerts and emails. It skips members who can't view the content, sends each member at most one alert and one email, and finishes in the background when there are many.

You need two classes: a notifier, which finds the watchers and sends to one member, and the service that runs it.

## Before you start

- [Add an alert handler](./add-an-alert-handler.md) for the new content, with a template for the action `insert`. The examples use the [entity](../data/create-an-entity.md) `Demo\Example:Item`, with the content type `demo_item`. It has the columns `item_id`, `title`, `category_id`, `user_id` and `username`, a `Category` relation and a `canView()` method.
- [Let users watch your content](./let-users-watch-content.md), which adds the **Watch** button and records who watches each category. The examples use the entity from that guide, `Demo\Example:CategoryWatch`.
- [Create a service](../data/create-a-service.md) that creates an item. The examples add to `CreatorService`, and to the controller action that calls it.

## Steps

### Create the notifier

Create a class that extends `XF\Notifier\AbstractNotifier`:

```php
<?php

namespace Demo\Example\Notifier\Item;

use Demo\Example\Entity\Item;
use XF\App;
use XF\Entity\User;
use XF\Notifier\AbstractNotifier;

class CategoryWatch extends AbstractNotifier
{
    /**
     * @var Item
     */
    protected $item;

    public function __construct(App $app, Item $item)
    {
        parent::__construct($app);

        $this->item = $item;
    }

    public function getDefaultNotifyData()
    {
        $finder = $this->app()->finder('Demo\Example:CategoryWatch')
            ->where('category_id', $this->item->category_id)
            ->where('User.user_state', 'valid')
            ->where('User.is_banned', 0);

        $activeLimit = $this->app()->options()->watchAlertActiveOnly;
        if (!empty($activeLimit['enabled']))
        {
            $finder->where('User.last_activity', '>=', \XF::$time - 86400 * $activeLimit['days']);
        }

        $notifyData = [];
        foreach ($finder->fetchColumns(['user_id', 'email_subscribe']) AS $watch)
        {
            $notifyData[$watch['user_id']] = [
                'alert' => true,
                'email' => (bool) $watch['email_subscribe'],
            ];
        }

        return $notifyData;
    }

    public function canNotify(User $user)
    {
        return $user->user_id != $this->item->user_id
            && !$user->isIgnoring($this->item->user_id);
    }

    public function sendAlert(User $user)
    {
        $item = $this->item;

        return $this->basicAlert(
            $user,
            $item->user_id,
            $item->username,
            'demo_item',
            $item->item_id,
            'insert'
        );
    }

    public function sendEmail(User $user)
    {
        if (!$user->email || $user->user_state != 'valid')
        {
            return false;
        }

        $this->app()->mailer()->newMail()
            ->setToUser($user)
            ->setTemplate('demo_example_watched_category_item', [
                'item' => $this->item,
                'category' => $this->item->Category,
            ])
            ->queue();

        return true;
    }
}
```

- `getDefaultNotifyData()` returns the members to notify, and whether each gets an alert, an email or both. `watchAlertActiveOnly` is the administrator's option [**Only send watched content alerts/emails to users active in last:**](../../../manual/reference/options/email.md).
- `canNotify()` leaves out the author, and members who ignore the author.
- `basicAlert()` sends an alert that stays unread until your code or the member marks it as read.

### Create the service

Create a class that extends `XF\Service\AbstractNotifier`:

```php
<?php

namespace Demo\Example\Service\Item;

use Demo\Example\Entity\Item;
use Demo\Example\Notifier\Item\CategoryWatch;
use XF\App;
use XF\Entity\User;
use XF\Service\AbstractNotifier;

class NotifierService extends AbstractNotifier
{
    /**
     * @var Item
     */
    protected $item;

    public function __construct(App $app, Item $item)
    {
        parent::__construct($app);

        $this->item = $item;
    }

    public static function createForJob(array $extraData)
    {
        $item = \XF::app()->find(Item::class, $extraData['itemId'], ['Category']);
        if (!$item)
        {
            return null;
        }

        return \XF::service(self::class, $item);
    }

    protected function getExtraJobData()
    {
        return ['itemId' => $this->item->item_id];
    }

    protected function loadNotifiers()
    {
        return [
            'categoryWatch' => $this->app->notifier(CategoryWatch::class, $this->item),
        ];
    }

    protected function loadExtraUserData(array $users)
    {
    }

    protected function canUserViewContent(User $user)
    {
        return \XF::asVisitor($user, function ()
        {
            return $this->item->canView();
        });
    }
}
```

- `getExtraJobData()` returns what a [background job](../../concepts/data/job-queue.md) needs to load the item again, and `createForJob()` rebuilds the service from it.

- `loadNotifiers()` can return several notifiers, such as one for people mentioned in the item. They run in order, and a member who gets an alert from one doesn't get another from the next.

- `loadExtraUserData()` can load what `canView()` needs for a group of members at once. If you have [per-content permissions](../options-and-permissions/add-content-permissions.md), load them here:

  ```php
  $combinationIds = [];
  foreach ($users AS $user)
  {
      $combinationIds[$user->permission_combination_id] = $user->permission_combination_id;
  }

  $this->app->permissionCache()->cacheMultipleContentPermsForContent(
      $combinationIds,
      'demo_category',
      $this->item->category_id
  );
  ```

### Send the notifications

1. Create the email template and its phrases, as [Send an email](./send-an-email.md) describes. The example uses `demo_example_watched_category_item`. End it with links that stop these emails: see [Add an email stop handler](./add-an-email-stop-handler.md).

2. Add a method to `CreatorService` that runs the notifier, only if other members can see the item. `isVisible()` comes from [Build pages for your content](../controllers-and-routes/build-content-pages.md):

   ```php
   public function sendNotifications(): void
   {
       if ($this->item->isVisible())
       {
           $this->service(NotifierService::class, $this->item)->notifyAndEnqueue(3);
       }
   }
   ```

   This notifies members for up to 3 seconds, then leaves the rest to a background job.

3. Call it in the controller, here `CategoryController::actionAddItem()`, after the item is saved:

   ```php
   $item = $creator->save();
   $creator->sendNotifications();
   ```

4. If items can wait for approval, also run the notifier when one is approved. In your [approval queue handler](../moderation/add-an-approval-queue-handler.md), change `actionApprove()`:

   ```php
   use Demo\Example\Service\Item\NotifierService;

   public function actionApprove(Item $item)
   {
       $this->quickUpdate($item, 'item_state', 'visible');

       \XF::service(NotifierService::class, $item)->notifyAndEnqueue(3);
   }
   ```

5. On the page that shows the item, [mark the alert as read](./send-an-alert.md#mark-the-alert-as-read).

## Check that it worked

1. As one member, watch a category with emails on.
2. As another member, add an item to it.
3. The first member has one alert and one email. The second has neither.
4. Repeat with a member who watches the category but isn't allowed to view the item. They get nothing.

If the email is missing, see how to check it in [Send an email](./send-an-email.md#check-that-it-worked).

## Undo the change

Remove the calls to the service first, then delete the two classes, the email template and its phrases. Jobs already waiting end without sending anything once the service is gone.

## Related

- [Create a service](../data/create-a-service.md)
- [Watch content automatically](../../../manual/using/notifications/watch-content-automatically.md): the member's preferences, which you can follow when they add an item
- [Create a job](../jobs-and-commands/create-a-job.md)
