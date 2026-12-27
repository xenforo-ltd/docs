---
title: Display order
description: How the display order number decides where nodes, navigation entries, notices, widgets and other items appear in relation to each other.
type: explanation
covers:
  - concept:XF:display-order
replaces:
  - /manual/common-concepts/display-order
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Display order is a number that decides where an item appears among the items around it: lower numbers come first. Administrators meet it all over the [admin control panel](./index.md), as a field called **Display order** on the form for a [forum](../forums/index.md), a [navigation tab](./public-navigation.md), a [notice](../../running/communication-and-seo/communication/create-a-notice.md) and many other things.

## How the number works

Only the comparison matters, not the number itself. Items numbered 1, 2 and 3 appear in the same order as items numbered 10, 200 and 5000. The number is a whole number, and can't be below 0.

XenForo's own [navigation tabs](./public-navigation.md) show how this is used. **Forums** has a display order of 200, **What's new** has 300 and **Members** has 600. The gap before **Members** leaves room: the [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md) [add-on](./add-ons.md) adds its **Media** tab at 400 and [XenForo Resource Manager](../../official-add-ons/resource-manager/index.md) adds **Resources** at 500, so both fit in without anything being renumbered.

Leave gaps in your own numbers for the same reason. Counting in tens or hundreds lets you put something between two items later.

If two items have the same number, don't rely on which one comes first. Give them different numbers.

## Items inside other items

When items can be nested, display order compares only items with the same parent. For example:

- **News** (10)
  - **Announcements** (500)
  - **Events** (600)
- **General chat** (20)
  - **Introductions** (1)

**Introductions** has the lowest number of all, but it stays inside **General chat**, after everything in **News**. Its number is compared only with other items in **General chat**. To move an item to another parent, change its parent instead.

## Where it's used

Among other things, display order sets the order of:

- [nodes](../forums/index.md), such as forums and categories
- [navigation entries](./public-navigation.md)
- [widgets](./widgets.md) in the same position: a widget has a separate number for each position it's in
- [notices](../../running/communication-and-seo/communication/create-a-notice.md), and [advertisements](../../running/appearance/navigation-and-widgets/create-an-advertisement.md) in the same position
- [thread prefixes](../content/thread-prefixes.md) and [custom fields](../content/custom-fields.md)
- smilies and [reactions](../content/reactions.md)

[Options](./options.md) have a display order too, but it's set by XenForo or the add-on they came with, and you can't change it.

## Sorting by dragging

Nodes, navigation entries, smilies and reactions also have a **Sort** screen, where you drag items into place instead of typing numbers. Saving it renumbers the items for you, with an equal gap between each one and the next. See [Reorder nodes](../../running/forums-and-content/nodes/reorder-nodes.md) and [Reorder the navigation](../../running/appearance/navigation-and-widgets/reorder-the-navigation.md).

## Display styling priority is different

[User groups](../groups-and-permissions/user-groups.md) have a similar-looking number called **Display styling priority**, which works the other way around. When a member is in several groups, the group with the highest number decides how their username and title look.

## Related

- [Public navigation](./public-navigation.md)
- [Widgets and widget positions](./widgets.md)
