---
title: Support actions before registration
description: Let a guest start an action, such as posting, that completes after they register, with a pre-registration action handler.
type: how-to
covers:
  - extension-point:XF:pre-registration-action
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A board can let guests [write before they register](../../../manual/using/account/post-before-registering.md). XenForo keeps what they wrote, sends them to the registration form, and posts it once their account is ready. As an [add-on](../../../manual/concepts/board/add-ons.md) developer, support this if members can post content of their own through your add-on.

XenForo calls it a pre-registration action. Your entity and controller let the guest start it, and a handler finishes it. In this example, a guest adds an item to a category.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and one for what it's added to. The examples use `Demo\Example:Item` and `Demo\Example:Category`.
- [Register both content types](../content/register-a-content-type.md), here `demo_item` and `demo_category`, and [add an alert handler](../alerts-and-email/add-an-alert-handler.md) for `demo_item`.
- Have a [service](../data/create-a-service.md) that creates the content, here `CreatorService`, and [a public page with the form](../controllers-and-routes/save-a-form.md#save-a-form-that-members-use). The example changes `CategoryController::actionAddItem()` from that guide.
- [Add the permission](../options-and-permissions/add-a-permission.md) to post. The example uses `addItem` in the group `demoExample`.
- On your development board, go to **Setup > Options > User registration**. Under **Writing before registering setup**, select **Enable writing before registering**, then save. It's off by default.

## Steps

### Let guests start the action

1. In the category's entity class, add a second permission check beside the one for members:

   ```php
   public function canAddItem(&$error = null): bool
   {
       return \XF::visitor()->user_id
           && \XF::visitor()->hasPermission('demoExample', 'addItem');
   }

   public function canAddItemPreReg(): bool
   {
       if (\XF::visitor()->user_id || $this->canAddItem())
       {
           return false;
       }

       return \XF::canPerformPreRegAction(function ()
       {
           return $this->canAddItem();
       });
   }
   ```

   `canPerformPreRegAction()` runs your check as a stand-in user, who has the permissions of the user groups chosen under **Writing before registering setup**. It returns `false` if the option or registration is off.

2. In the controller, accept either check. Build and validate the item as the stand-in user, but don't save it. Give the details to XenForo instead:

   ```php
   public function actionAddItem(ParameterBag $params)
   {
       $category = $this->assertViewableRecord(Category::class, $params->category_id);
       $isPreReg = $category->canAddItemPreReg();

       if (!$category->canAddItem($error) && !$isPreReg)
       {
           return $this->noPermission($error);
       }

       if (!$this->isPost())
       {
           return $this->view('Demo\Example:Item\Add', 'demo_example_item_add', [
               'category' => $category,
           ]);
       }

       $title = $this->filter('title', 'str');
       $message = $this->plugin(EditorPlugin::class)->fromInput('message');
       $errors = [];

       $creator = \XF::asPreRegActionUserIfNeeded(
           $isPreReg,
           function () use ($category, $title, $message, $isPreReg, &$errors)
           {
               $creator = $this->service(CreatorService::class, $category);
               $creator->setTitle($title);
               $creator->setMessage($message);
               if ($isPreReg)
               {
                   $creator->getItem()->username = 'preRegAction-' . \XF::$time;
               }
               $creator->validate($errors);

               return $creator;
           }
       );

       if ($errors)
       {
           return $this->error($errors);
       }

       if ($isPreReg)
       {
           return $this->plugin(PreRegActionPlugin::class)->actionPreRegAction(
               'Demo\Example:Item\Create',
               $category,
               ['title' => $title, 'message' => $message]
           );
       }

       $item = $creator->save();

       return $this->redirect($this->buildLink('demo-items', $item));
   }
   ```

   Add `use XF\ControllerPlugin\PreRegActionPlugin;` at the top. The stand-in user has no name, so the item gets a temporary one, or it wouldn't be valid. It's never saved.

   This [controller plugin](../controllers-and-routes/use-a-controller-plugin.md) stores the array and sends the guest to the registration form. If your action has a CAPTCHA or a spam check, skip both when `$isPreReg` is `true`. Registration has its own CAPTCHA, and the spam check can run in the handler's `executeAction()`, as it does for XenForo's threads and replies. The plugin doesn't handle attachments.

3. In your templates, show the button or form to guests too:

   ```html
   <xf:if is="$category.canAddItem() OR $category.canAddItemPreReg()">
       ...
   </xf:if>
   ```

### Finish the action

1. Create the handler, `src/addons/Demo/Example/PreRegAction/Item/Create.php`. The name `Demo\Example:Item\Create` that you gave the plugin stands for this class, so there's nothing to register:

   ```php
   <?php

   namespace Demo\Example\PreRegAction\Item;

   use Demo\Example\Service\Item\CreatorService;
   use XF\Entity\PreRegAction;
   use XF\Entity\User;
   use XF\Mvc\Entity\Entity;
   use XF\PreRegAction\AbstractHandler;
   use XF\Repository\UserAlertRepository;

   class Create extends AbstractHandler
   {
       public function getContainerContentType(): string
       {
           return 'demo_category';
       }

       public function getDefaultActionData(): array
       {
           return ['title' => '', 'message' => ''];
       }

       protected function canCompleteAction(
           PreRegAction $action,
           Entity $containerContent,
           User $newUser
       ): bool
       {
           return $containerContent->canAddItem();
       }

       protected function executeAction(
           PreRegAction $action,
           Entity $containerContent,
           User $newUser
       )
       {
           $creator = \XF::service(CreatorService::class, $containerContent);
           $creator->setTitle($action->action_data['title']);
           $creator->setMessage($action->action_data['message']);

           return $creator->validate() ? $creator->save() : null;
       }

       protected function sendSuccessAlert(
           PreRegAction $action,
           Entity $containerContent,
           User $newUser,
           Entity $executeContent
       )
       {
           \XF::repository(UserAlertRepository::class)->alertFromUser(
               $newUser,
               null,
               'demo_item',
               $executeContent->getEntityId(),
               'pre_reg',
               ['welcome' => $action->isForNewUser()],
               ['autoRead' => false]
           );
       }

       protected function getStructuredContentData(
           PreRegAction $preRegAction,
           Entity $containerContent
       ): array
       {
           return [
               'title' => $containerContent->title,
               'content_title' => $preRegAction->action_data['title'],
               'bb_code' => $preRegAction->action_data['message'],
           ];
       }
   }
   ```

   The container is what the content is added to, here the category. `canCompleteAction()` and `executeAction()` run with the new member as the [visitor](../../concepts/architecture/visitor.md). If either fails, XenForo alerts the member that their content couldn't be submitted.

   `getStructuredContentData()` is optional. It shows the content to a moderator who's [approving the registration](../../../manual/moderating/approvals/approve-new-members.md), and to the spam check at registration. For a message without BB code, use `text` in place of `bb_code`.

2. [Add the public template](../templates/add-a-template.md) `alert_demo_item_pre_reg` and [its phrase](../templates/add-a-phrase.md), `demo_example_your_item_x_was_added`:

   ```html
   {{ phrase('demo_example_your_item_x_was_added', {
       'title': '<a href="' . link('demo-items', $content) . '" class="fauxBlockLink-blockLink">' . $content.title . '</a>'
   }) }}
   ```

3. If your service records an IP address, let the handler give it `$action->ip_address`. The action can finish while a moderator approves the account, and the request's own IP address is then the moderator's.

XenForo deletes an action that's still unfinished after 21 days.

## Check that it worked

1. Log out, then add an item. The registration form opens, with a notice that starts "Thanks for your contribution."
2. Register. If the board asks you to confirm your email address, or a moderator to approve you, do that too.
3. The item is in the category under the new member's name, and the member has your alert.

## Related

- [Configure registration](../../../manual/running/members/registration-and-login/configure-registration.md): the option for administrators
- [Add an approval queue handler](../moderation/add-an-approval-queue-handler.md): hold new members' content for a moderator
- [Add a spam checker](../payments-captcha-and-spam/add-a-spam-checker.md)
