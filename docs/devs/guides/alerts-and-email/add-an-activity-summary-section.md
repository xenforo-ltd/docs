---
title: Ship an activity summary section
description: Add a section to the activity summary email with an activity summary definition and a section class.
type: how-to
covers:
  - extension-point:XF:activity-summary-section
  - acp-navigation:XF:activitySummaryDefinitions
  - route:XF:admin:activity-summary/definitions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

The [activity summary](../../../manual/running/communication-and-seo/communication/set-up-the-activity-summary-email.md) is an email that XenForo sends to members who haven't visited for a while. It's made of sections, such as **Latest threads**. As an add-on developer, ship an activity summary definition, a kind of section, so that administrators can include your add-on's content.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- Have something to show. The example lists an [entity](../data/create-an-entity.md) called `Demo\Example:Item`, which has a [finder](../data/create-a-finder.md), a `title`, a `user_id`, an `item_date`, a `canView()` method and a public page at the route `demo-items`. [Build pages for your content](../controllers-and-routes/build-content-pages.md) adds the last two.
- Check that your board can send email: [test outbound email](../../../manual/installing/email/test-outbound-email.md).
- To test the section, you need the **Manage activity summary** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Write the section class

Create a class that extends `XF\ActivitySummary\AbstractSection`, in your add-on's `ActivitySummary` folder. The class must be in an `ActivitySummary` namespace, as here, or XenForo can't load it.

```php
<?php

namespace Demo\Example\ActivitySummary;

use Demo\Example\Finder\ItemFinder;
use XF\ActivitySummary\AbstractSection;
use XF\ActivitySummary\Instance;
use XF\Http\Request;
use XF\Mvc\Entity\Finder;

class NewItems extends AbstractSection
{
    protected $defaultOptions = [
        'limit' => 5,
    ];

    protected function getBaseFinderForFetch(): Finder
    {
        return $this->finder(ItemFinder::class)
            ->with('Category')
            ->setDefaultOrder('item_date', 'DESC');
    }

    protected function findDataForFetch(Finder $finder): Finder
    {
        return $finder
            ->where('item_date', '>', $this->getActivityCutOff())
            ->limit(max($this->options['limit'] * 5, 25));
    }

    protected function renderInternal(Instance $instance): string
    {
        $user = $instance->getUser();

        $items = $this->fetchData()->filter(function ($item) use ($user)
        {
            return $item->canView() && !$user->isIgnoring($item->user_id);
        });

        if (!$items->count())
        {
            return '';
        }

        return $this->renderSectionTemplate($instance, 'demo_example_activity_summary_new_items', [
            'items' => $items->slice(0, $this->options['limit']),
        ]);
    }

    public function verifyOptions(Request $request, array &$options, &$error = null)
    {
        $options = $request->filter([
            'limit' => 'uint',
        ]);

        if ($options['limit'] < 1)
        {
            $options['limit'] = 1;
        }

        return true;
    }
}
```

- `findDataForFetch()` chooses the items. The query runs once for a batch of recipients, so it can't depend on who receives the email. Fetch more than you need, because some items are removed for each member.
- `getBaseFinderForFetch()` sets the relations and the order. If the batch continues in a later job, XenForo loads the same items by ID with this finder alone.
- `getActivityCutOff()` returns the start of the period that the summary covers: the last 14 days, unless the administrator changes it.
- `renderInternal()` runs once for each recipient, with that member as the [visitor](../../concepts/architecture/visitor.md). Check permissions here, and return an empty string to leave the section out.
- `verifyOptions()` receives the submitted options. Always replace `$options` with [filtered values](../../concepts/architecture/input-filtering.md).

### Add the templates

1. [Add a template](../templates/add-a-template.md) of the type `email` with the name you passed to `renderSectionTemplate()`, here `demo_example_activity_summary_new_items`. XenForo's macros give it the same design as the other sections:

   ```html
   <xf:macro id="activity_summary_macros::outer_header" arg-title="{$title}" />

   <xf:foreach loop="$items" value="$item">
       <xf:set var="$header">
           <a href="{{ link('canonical:demo-items', $item) }}">{$item.title}</a>
       </xf:set>

       <xf:macro id="activity_summary_macros::block"
           arg-header="{$header}"
           arg-content="{{ date_time($item.item_date) }}" />
   </xf:foreach>
   ```

   XenForo provides `$title`, `$options` and `$section`. The `block` macro prints `arg-content` without escaping it, so don't pass it text from members as it is.

2. Add an `admin` template for the options. Its name is `activity_summary_options_` followed by the definition ID you'll use in the next step, here `activity_summary_options_demo_example_new_items`:

   ```html
   <hr class="formRowSep" />

   <xf:numberboxrow name="options[limit]" value="{$options.limit}" min="1"
       label="{{ phrase('maximum_entries') }}" />
   ```

   If the section has no options, skip this template, `$defaultOptions` and `verifyOptions()`, and add a `getOptionsTemplate()` method that returns `null`.

### Register the definition

In the admin control panel:

1. Go to **Development > Activity summary definitions** and select **Add activity summary definition**. The page is available only in development mode.
2. In **Definition ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demo_example_new_items`. IDs are shared by every add-on on the board, so start yours with something unique.
3. Enter a **Title**, which is the section's default heading in the email, and a **Description** for administrators.
4. In **Definition class**, enter the full class name, `Demo\Example\ActivitySummary\NewItems`.
5. In **Add-on**, select your add-on.
6. Select **Save**.

Or run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-make:activity-summary-definition Demo/Example:demo_example_new_items \
  --class='Demo\Example\ActivitySummary\NewItems' \
  --title="New items" --description="Lists the newest items."
```

The output includes `Activity summary definition 'demo_example_new_items' created.`

### Add the section when your add-on is installed

A definition adds nothing to the email until there's a section that uses it. Administrators can [add one](../../../manual/running/communication-and-seo/communication/add-an-activity-summary-section.md) themselves, or you can create it in the `postInstall()` method of your [Setup class](../add-ons/write-a-setup-class.md):

```php
public function postInstall(array &$stateChanges)
{
    $this->createActivitySummarySection('demo_example_new_items', [
        'display_order' => 50,
        'options' => ['limit' => 5],
    ]);
}
```

### Add a number to the top of the email

The email starts with a row of totals. Your section's total appears there if the administrator keeps **Display total count in summary** selected. It counts everything that matches the query, ignoring its limit and including items that the member can't view. To count something else, override `getTotal()`.

To add a number that doesn't belong to a section, listen to a [code event](../../reference/code-events/templates-and-content.md): `activity_summary_global_display_values` for a number that's the same for everyone, or `activity_summary_instance_display_values` for one that depends on the member.

## Check that it worked

1. Create an item, so that there's something to list.
2. On **Development > Activity summary definitions**, select **Add activity summary** beside your definition. The form shows your options at the bottom. Select **Save**.
3. Go to **Communication > Activity summary**, select **Send test email** and confirm. The email that arrives includes your section.

XenForo says the test email was sent even when every section was empty and there was no email. If nothing arrives, check that the item is recent enough and that you can view it.

## Undo the change

:::danger
Deleting a definition also deletes every section that administrators created from it. This can't be undone.
:::

Go to **Development > Activity summary definitions**, select the delete icon beside the definition, and confirm. Then delete the class and the two templates, and remove the `createActivitySummarySection()` call if you added one.

## Related

- [Set up the activity summary email](../../../manual/running/communication-and-seo/communication/set-up-the-activity-summary-email.md): when it's sent, and to whom
- [Create a widget definition](../widgets/create-a-widget.md): show the same content on the board
- [xf-make commands](../../reference/commands/xf-make.md): every argument of `xf-make:activity-summary-definition`
