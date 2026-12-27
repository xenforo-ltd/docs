---
title: Add a navigation entry to your add-on
description: Ship a tab or link in the public navigation with your add-on, and keep the tab selected while someone is on your pages.
type: how-to
covers:
  - extension-point:XF:public-navigation
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

To let people find your add-on's pages, ship an entry in the [public navigation](../../../manual/concepts/board/public-navigation.md) with it: a tab at the top level, or a link under one. This guide is for add-on developers. To add a link to one board only, see [Add or edit a navigation entry](../../../manual/running/appearance/navigation-and-widgets/add-a-navigation-entry.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`.
- [Add a public page](./add-a-public-page.md) to link to. The examples use the route prefix `demo-categories`.
- To use the admin control panel, you need the **Manage navigation** [admin permission](../../../manual/concepts/groups-and-permissions/administrators.md).

## Steps

### Add the entry in the admin control panel

1. Go to **Setup > Navigation > Public navigation**, then select **Add navigation**.
2. In **Navigation ID**, enter an ID such as `demoExample`. IDs are shared by every add-on on the board, so make yours unique.
3. Enter a **Title**. XenForo saves it as the phrase `nav.demoExample`, so it can be translated.
4. For a tab, leave **Parent navigation entry** blank. For a link under a tab, choose the tab.
5. Enter a **Display order**. XenForo's **Forums** tab is at 200 and **Members** at 600.
6. In **Type**, choose **Basic**. For other cases, see [Choose another type](#choose-another-type).
7. In **Link**, enter `{{ link('demo-categories') }}`.
8. To hide the entry from people who can't use the page, enter a **Display condition**, such as `$xf.visitor.hasPermission('demoExample', 'view')`, which checks a [permission](../options-and-permissions/add-a-permission.md). This doesn't protect the page, so check the permission in the controller too.
9. In **Add-on**, select your add-on, so that its releases include the entry. Then select **Save**.

### Add the entry from the command line

Run this in the board's root directory, where `cmd.php` is. Keep the single quotes, because in double quotes the shell replaces `$xf`:

```bash
php cmd.php xf-make:navigation Demo/Example:demoExample --title="Example" --order=450 \
  --link='{{ link("demo-categories") }}' \
  --display-condition='$xf.visitor.hasPermission("demoExample", "view")'
```

The output includes `Navigation entry 'demoExample' created.`

### Select the tab on your pages

XenForo highlights a tab, and shows the links under it, when the page's section context is the tab's ID. Go to **Development > Navigation > Routes**, open your public route, and set **Section context** to `demoExample`. Use the ID of a top-level entry, because only those can be selected.

To choose a different tab for one page, set it in the page's template:

```html
<xf:page option="section" value="demoExample" />
```

### Choose another type

A **Callback** entry gets its link from PHP. Use one when the title, the link or a badge depends on data. Enter the class and method in **Callback**. **Context value** is optional text that's passed to the method.

```php
<?php

namespace Demo\Example;

class Navigation
{
    public static function getEntry(array $navData, $context, $selectedNav)
    {
        $visitor = \XF::visitor();
        if (!$visitor->user_id)
        {
            return null;
        }

        return [
            'title' => \XF::phrase('nav.' . $navData['navigation_id']),
            'href' => \XF::app()->router('public')->buildLink('demo-categories'),
            'counter' => $visitor->demo_example_unread,
        ];
    }
}
```

Returning `null` hides the entry and everything under it. `counter` shows a number as a badge, here from a column that the add-on [added to the user entity](../extending/extend-an-entity.md). The method runs on every page that shows the navigation, so avoid slow queries in it.

A **Node** entry links to one [forum or other node](../../../manual/concepts/forums/index.md) by its ID. Nodes have different IDs on each board, so don't ship one with an add-on.

If administrators should be able to add your kind of link themselves, [add a navigation type](./add-a-navigation-type.md).

## Check that it worked

1. Open the board. The entry is in the navigation.
2. Select it. Your page opens, and the tab stays selected.
3. Open the board as a guest, or as a member without the permission. The entry is hidden.

If an entry's code fails, a board in debug mode, which development mode turns on, shows the error instead of the page. On other boards, the whole navigation disappears. Look in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md) for "Error rendering navigation:".

When you release an upgrade, each board keeps its own display order for the entry, and its own choice of whether the entry is enabled.

## Undo the change

In **Setup > Navigation > Public navigation**, give any entries under yours another parent.

:::danger
Deleting an entry also deletes every entry under it, including those of other add-ons and those an administrator added.
:::

Then delete your entry.

## Related

- [Routing and link building](../../concepts/architecture/routing.md)
- [Application and request code events](../../reference/code-events/application-and-requests.md): `navigation_setup` changes the finished navigation
- [Add a permission](../options-and-permissions/add-a-permission.md)
- [Template syntax](../../../manual/concepts/styles-and-languages/template-syntax.md)
- [`xf-make` commands](../../reference/commands/xf-make.md)
