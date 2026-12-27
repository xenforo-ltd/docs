---
title: Set up a widget
description: Add a widget, such as new posts or members online, to one or more widget positions, and set its options and display conditions.
type: how-to
covers:
  - acp-task:XF:set-up-a-widget
  - acp-navigation:XF:widgets
  - route:XF:admin:widgets
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A [widget](../../../concepts/board/widgets.md) is a block of content you can place around your board, such as a list of new posts or the members who are online. Add one to fill the sidebar (the column on the right of a page), show statistics or put your own HTML on a page. This is a task for an administrator with the **Manage widgets** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Decide two things:

- **What to show.** Each kind of widget is called a widget definition. [Widget definitions](../../../reference/widgets.md) lists the ones XenForo includes.
- **Where to show it.** [Widgets and widget positions](../../../concepts/board/widgets.md) lists the positions and the pages they're on.

## Steps

### Add a widget

1. In the [admin control panel](../../../concepts/board/index.md), go to **Appearance > Widgets**.
2. Select **Add widget**.
3. Choose a **Widget definition**, such as **New posts**, **Members online** or **HTML**, and select **Add widget**.
4. In **Widget key**, enter a unique name of up to 50 letters, numbers and underscores, such as `sidebar_new_posts`. Visitors don't see it on the page.
5. Enter a **Title** to use as the widget's heading, or leave it empty for the standard one. Some widgets don't show a heading.
6. Under **Display in positions**, select each position you want. A number box appears beside each one. It's the widget's [display order](../../../concepts/board/display-order.md) there: lower numbers come first. The widgets in the [forum list](../../../concepts/forums/index.md)'s sidebar on a new board are numbered from 10 to 50, so 5 goes above them and 60 below.
7. To limit who sees the widget, enter a **Display condition** in XenForo's [template syntax](../../../concepts/styles-and-languages/template-syntax.md). `$xf.visitor.user_id` shows it only to logged-in members, and `!$xf.visitor.user_id` only to guests. Leave it empty to show the widget to everyone.
8. Set the options at the bottom of the form, which depend on the definition:
   - **New posts** has a **Maximum entries** number and a **Forum limit** list, to show [threads](../../../concepts/content/threads-and-posts.md) from certain [forums](../../../concepts/forums/index.md) only. For **Display style**, choose **Simple** in a sidebar, because **Standard** is a full-size thread list.
   - **Members online** has a **Maximum usernames** number.
   - **HTML** has a **Template** box for your HTML. XenForo puts it inside a standard block, like other widgets. Select **Advanced mode** to show only your HTML, without the block.
9. Select **Save**.

### Change or remove a widget

The list at **Appearance > Widgets** shows each widget under every position it's in. Widgets with no position are listed under **(No position)**.

- **To change a widget**, select its title. Your changes apply in all its positions.
- **To remove it from one position**, select the delete icon next to it under that position, then select **Delete**. If that was its last position, XenForo keeps the widget without a position, unless you select **This is the last position for this widget. Permanently delete the widget.**
- **To delete it everywhere**, select its title, then select **Delete** at the top of the page. This can't be undone, and the contents of an **HTML** widget go with it. To keep a widget for later, clear all its positions instead.

## Check that it worked

Open a page that has the position you chose. On a narrow screen, the sidebar is below the page's main content.

If you can't see the widget, check that it has a position on that page, that you meet its display condition, and that there's something for it to show. The **Today's birthdays**, [**Member stat**](../../members/profiles-and-trophies/create-a-member-statistic.md), **Members online** and **Newest members** widgets show only to people with the **View member lists** [permission](../../../concepts/groups-and-permissions/permissions.md). For a guest's view, open the board in a private browser window.

If the widget shows in one [style](../../../concepts/styles-and-languages/styles.md) but not in another, the second style probably has its own version of the page's [template](../../../concepts/styles-and-languages/templates.md), without the widget position. [Choose another style](../../../using/settings/choose-a-style.md) to compare. Then [merge the outdated template](../styles/templates/merge-outdated-templates.md), or [revert it](../styles/templates/revert-a-template.md) if you don't need its changes.

## Undo the change

[Change or remove the widget](#change-or-remove-a-widget). XenForo doesn't keep a widget's earlier settings.

## Related

- [Show gallery content in widgets](../../../official-add-ons/media-gallery/running/show-gallery-widgets.md): for boards with XenForo Media Gallery
- [Show resources in widgets](../../../official-add-ons/resource-manager/running/show-resource-widgets.md): for boards with XenForo Resource Manager
- [Create an advertisement](./create-an-advertisement.md): ads have positions of their own
