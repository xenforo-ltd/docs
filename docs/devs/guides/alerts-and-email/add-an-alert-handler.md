---
title: Add an alert handler
description: Let users receive alerts about an add-on's content with an alert handler and alert templates.
type: how-to
covers:
  - extension-point:XF:alert-handler
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

An alert handler is the class that lets XenForo show [alerts](../../../manual/using/notifications/read-your-alerts.md) about a [content type](../../concepts/data/content-types.md). It decides who can see them, which [template](../../../manual/concepts/styles-and-languages/templates.md) renders them and which ones members can turn off. As an add-on developer, add one before you [send an alert](./send-an-alert.md) about your own content.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Create an entity](../data/create-an-entity.md) for the content, and [register its content type](../content/register-a-content-type.md). The examples use `Demo\Example:Item`, with the content type `demo_item`, a `title` and a `canView()` method.
- [Build pages for your content](../controllers-and-routes/build-content-pages.md), including the `canView()` method and a page that shows an item. The examples use the route `demo-items`.

Choose a name of up to 30 characters for each event that causes an alert. This is the alert's action. The examples use `insert`, for a new item.

## Steps

### Create and register the handler

1. Create a class that extends `XF\Alert\AbstractHandler`:

   ```php
   <?php

   namespace Demo\Example\Alert;

   use XF\Alert\AbstractHandler;

   class ItemHandler extends AbstractHandler
   {
       public function getEntityWith()
       {
           return ['Category'];
       }

       public function getOptOutActions()
       {
           return ['insert'];
       }

       public function getOptOutDisplayOrder()
       {
           return 40000;
       }
   }
   ```

   - `getEntityWith()` lists the relations to load with the content, here the item's category. Include what `canView()` and your templates use, so that a page of alerts doesn't run a query for each one.
   - `getOptOutActions()` lists the actions that members can turn off. Leave out any that they must always receive.
   - `getOptOutDisplayOrder()` places those choices on the member's **Preferences** page, lowest number first. XenForo's own go up to 30005.

   XenForo calls the entity's `canView()` method, and hides the alert if it returns `false`. If the entity has no such method, override `canViewContent()` in the handler, or showing the alert causes an error.

2. Register the handler. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:content-type-field Demo/Example:demo_item \
     alert_handler_class 'Demo\Example\Alert\ItemHandler'
   ```

### Add a template for each action

1. [Add a public template](../templates/add-a-template.md) named `alert_`, then the content type, `_` and the action. Here that's `alert_demo_item_insert`:

   ```html
   {{ phrase('demo_example_x_added_item_y', {
       'name': username_link($user, false, {'defaultname': $alert.username}),
       'title': '<a href="' . link('demo-items', $content) . '" class="fauxBlockLink-blockLink">' . $content.title . '</a>'
   }) }}
   ```

   `$content` is the item, `$user` is the member who caused the alert, `$alert` is the alert itself and `$extra` holds any data you sent with it. `$user` is empty if the sender was a guest or their account was deleted. The `fauxBlockLink-blockLink` class makes the whole alert open that link.

2. [Add the phrase](../templates/add-a-phrase.md) `demo_example_x_added_item_y`, with the text `{name} added the item {title}.`

3. Add a phrase for each action in `getOptOutActions()`. Its name is `alert_opt_out.` followed by the content type, `_` and the action, here `alert_opt_out.demo_item_insert`. It completes the sentence "Receive a notification when someone...", such as "Adds an item to a category you watch".

### Change the push notification

A [push notification](../../../manual/using/notifications/push-notifications.md) uses the alert's template with the HTML removed, and opens the `fauxBlockLink-blockLink` link. To change either, add a public template with the same name but starting `push_`, here `push_demo_item_insert`:

```html
{{ phrase('demo_example_x_added_item_y', {
    'name': $user.username ?: $alert.username,
    'title': $content.title
}) }}
<push:url>{{ link('canonical:demo-items', $content) }}</push:url>
```

## Check that it worked

1. As a test member, select the bell at the top of the board, then **Preferences**. Your phrase is listed under **Receive a notification when someone...**.
2. [Send that member an alert](./send-an-alert.md), then select the bell again. The alert shows your text and opens the item.

If an alert has no text, look for "is unknown" in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md): the template's name doesn't match the content type and action.

## Undo the change

Stop sending the alerts, then delete the `alert_handler_class` field at **Development > Execution manipulation > Content types**, the class, the templates and the phrases. Without the handler, members no longer see alerts they already received.

## Related

- [Send an alert from code](./send-an-alert.md)
- [Notify users watching your content](./notify-watchers.md)
- [Choose your alerts](../../../manual/using/notifications/alert-preferences.md): the member's side of the opt-out choices
