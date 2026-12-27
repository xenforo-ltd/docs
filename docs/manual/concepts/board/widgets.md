---
title: Widgets and widget positions
description: What widgets are, the positions they can be placed in, and how one widget can appear in several positions.
type: explanation
covers:
  - concept:XF:widgets
replaces:
  - /manual/appearance/widgets
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A widget is a block of content that you can place around your [board](./index.md), such as a list of new posts or the members who are online. Administrators with the **Manage widgets** admin permission choose which widgets appear, and where, at **Appearance > Widgets** in the admin control panel.

## The parts of a widget

- **The widget definition** is the kind of widget: **New posts**, **Members online**, **Forum statistics** and so on. It decides what the widget shows and which settings it has. XenForo includes a set of definitions, and [add-ons](./add-ons.md) can bring more.
- **The widget** is one use of a definition, with your settings. You can create several from the same definition, such as one **New posts** widget with five threads and another with ten.
- **The widget key** is a unique name you give each widget, so that it can be told apart from the others.
- **The positions** are the places where the widget appears.

For content of your own, use the **HTML** definition. It shows whatever HTML you enter, and accepts XenForo's [template syntax](../styles-and-languages/template-syntax.md).

## Widget positions

A widget position is a named place on a page that can hold widgets. Positions are built into the board's [templates](../styles-and-languages/templates.md), so you choose from a list.

Many position names mention one of two columns. The sidebar is the column on the right of a page, and the sidenav is the column on the left. On a narrow screen, the sidebar moves below the page's main content and the sidenav moves into a menu. A "node" in a position name is a [node](../forums/index.md): an entry in the forum list, such as a forum or a category.

These are the positions XenForo includes:

| Part of the board | Positions |
| --- | --- |
| Every page | **Public: Sidebar top**, **Public: Sidebar bottom** |
| Forum list, and New posts when it's the default forums page | **Forum overview: Top**, **Forum overview: Bottom** |
| Forum list | **Forum list: Above nodes**, **Forum list: Below nodes**, **Forum list: Sidebar** |
| New posts, when the **Forums default page** option is **New posts** | **Forum new posts: Sidebar** |
| A category's own page | **Category view: Sidebar** |
| A forum | **Forum view: Sidebar** |
| A thread | **Thread view: Above messages**, **Thread view: Below messages**, **Thread view: Below quick reply**, **Thread view: Sidebar** |
| Find threads | **Find threads: Sidenav** |
| What's new | **What's new: Overview**, **What's new: Sidebar**, **What's new: Sidenav** |
| Featured content | **Featured content list: Above features**, **Featured content list: Below features**, **Featured content list: Sidebar** |
| Members lists, profiles and current visitors | **Member wrapper: Sidenav**, **Member view: Sidebar**, **Online list: Sidebar** |
| Direct messages | **Direct message list: Sidebar**, **Direct message view: Sidebar** |
| Help pages | **Help page: Sidenav** |

Some positions depend on another setting. **Find threads: Sidenav**, for example, exists only if your [style](../styles-and-languages/styles.md) shows that page with side navigation. The list at **Appearance > Widgets** describes each position that has a widget in it.

## One widget in several positions

A widget can be in any number of positions, and it's the same widget in all of them: change its settings once and every copy changes. On a new board, the **Members online** widget is in the sidebars of the forum list and the What's new page, and of New posts when that's the default forums page.

Each position has its own [display order](./display-order.md) for the widget, so it can be at the top of one sidebar and the bottom of another.

Take care when you combine a position on every page with one on a single page. A widget in both **Public: Sidebar top** and **Forum list: Sidebar** appears twice on the forum list.

In the list at **Appearance > Widgets**, a widget is shown under each of its positions. Deleting it there removes it from that position only. To delete it from everywhere at once, open the widget and select **Delete**.

A widget doesn't have to have a position. It then appears nowhere until someone adds it to a template by its key.

## Who sees a widget

Widgets that list content respect each visitor's [permissions](../groups-and-permissions/permissions.md). **New posts**, for example, leaves out threads the visitor can't view.

To limit the widget itself, give it a display condition: a short expression in template syntax that must be true for the widget to appear. Widgets don't use the [user and page criteria](./criteria.md) that notices do.

If a widget's definition comes from an add-on, the widget disappears while that add-on is disabled.

## Related

- [Set up a widget](../../running/appearance/navigation-and-widgets/set-up-a-widget.md)
- [Widget definitions](../../reference/widgets.md): what each kind of widget shows
- [Create an advertisement](../../running/appearance/navigation-and-widgets/create-an-advertisement.md): ads have their own positions
- [Create a widget definition](../../../devs/guides/widgets/create-a-widget.md): for add-on developers
