---
title: Change an existing controller action
description: Run code before or after an action in a XenForo controller, and change the data, template or message in its reply.
type: how-to
covers:
  - extension-point:XF:modify-controller-action
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

To change what an existing page does, add a [class extension](../../concepts/architecture/class-extensions.md) to its controller. Your version of the action calls the original, then changes the [reply](../../concepts/architecture/controller-replies.md) it returns. This guide is for add-on developers. The example adds a member's latest items to their profile page.

To change only how a page looks, [modify its template](../templates/modify-a-template.md) instead.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`, and the [entity](../data/create-an-entity.md) `Demo\Example:Item`.
- Find the controller and the action. In **Development > Navigation > Routes**, open the route with the URL's prefix and read its **Controller** field. For a profile page, `members/name.1/`, the field says `XF:Member`. On a public route, that [short name](../../concepts/architecture/class-names.md) means `XF\Pub\Controller\MemberController`.
- Read the original action, and any action it passes the request to with `rerouteController()`. For a profile, `actionIndex()` hands over to `actionView()`, so that's the one to extend.

## Steps

### Extend the action

1. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:extension Demo/Example:XF/Pub/Controller/MemberController
   ```

   To register the extension by hand, see [Extend a class](../extending/extend-a-class.md).

2. Open `src/addons/Demo/Example/XF/Pub/Controller/MemberController.php`, and add the action:

   ```php
   <?php

   namespace Demo\Example\XF\Pub\Controller;

   use Demo\Example\Entity\Item;
   use XF\Mvc\ParameterBag;
   use XF\Mvc\Reply\View;

   class MemberController extends XFCP_MemberController
   {
       public function actionView(ParameterBag $params)
       {
           $reply = parent::actionView($params);

           if ($reply instanceof View)
           {
               $user = $reply->getParam('user');

               $items = $this->finder(Item::class)
                   ->where('user_id', $user->user_id)
                   ->where('item_state', 'visible')
                   ->order('item_date', 'DESC')
                   ->fetch(5);

               $reply->setParam('demoExampleItems', $items);
           }

           return $reply;
       }
   }
   ```

   The parent class is your class's name with `XFCP_` in front. No file contains it: XenForo creates the name when it loads the class, so that several add-ons can [extend the same class](../../concepts/architecture/class-extensions.md).

3. Show the data with a [template modification](../templates/modify-a-template.md) of the page's template, here `member_view`. Your parameter is available there as `$demoExampleItems`.

Three rules keep the action working, along with other add-ons that extend it:

- Check the type of the reply, because an action can also return an error, a redirect or a reroute.
- Always return a reply.
- Copy the original method's arguments exactly, and don't add type declarations that it doesn't have. A mismatch between two add-ons' extensions is a fatal PHP error.

### Change other parts of the reply

| Reply | Useful methods |
| --- | --- |
| `XF\Mvc\Reply\View` | `getParam()`, `setParam()`, `setParams()`, `setTemplateName()` |
| `XF\Mvc\Reply\Redirect` | `getUrl()`, `setUrl()`, `setMessage()` |
| `XF\Mvc\Reply\Error` | `addError()` |

Every type of reply also has `setResponseCode()`.

### Run code before the action

Put the code above the `parent::` call. To stop the action, return a different reply instead of calling the parent:

```php
public function actionView(ParameterBag $params)
{
    if (!\XF::visitor()->hasPermission('demoExample', 'viewProfiles'))
    {
        return $this->noPermission();
    }

    return parent::actionView($params);
}
```

### Save an extra field from a form

Many controllers build a save in a protected method whose name ends in `SaveProcess`. Extend that method rather than the action, so that your value is checked and saved with the rest. This example saves an extra checkbox from the member's **Preferences** page, in an extension of `XF\Pub\Controller\AccountController`:

```php
protected function preferencesSaveProcess(\XF\Entity\User $visitor)
{
    $form = parent::preferencesSaveProcess($visitor);

    $form->setup(function () use ($visitor)
    {
        $visitor->Option->demo_example_show_items = $this->filter('demo_example_show_items', 'bool');
    });

    return $form;
}
```

You also need to [add the column to the entity](../extending/extend-an-entity.md), here `XF\Entity\UserOption`, and add the checkbox to the template `account_preferences`.

### Cover every action

To run code for all of a controller's actions, extend `preDispatchController()` or `postDispatchController()` and call the parent. For many controllers at once, [listen to the code event](../extending/listen-to-a-code-event.md) `controller_pre_dispatch` or `controller_post_dispatch`. The event hint is the full name of a controller class, and without one your listener runs for every controller.

## Check that it worked

Open the page. If nothing changed, go to **Development > Execution manipulation > Class extensions** and check that the base class name is spelled correctly. Then open the page as a guest, and with a member ID that doesn't exist, to check that error replies still work.

## Related

- [Class names](../../concepts/architecture/class-names.md)
- [Application and request code events](../../reference/code-events/application-and-requests.md)
- [Security in add-ons](../../concepts/architecture/security.md)
- [Create or use a controller plugin](./use-a-controller-plugin.md)
