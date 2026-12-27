---
title: Public navigation
description: How the navigation tabs and their sub-navigation are built, and how nodes and add-ons add entries.
type: explanation
covers:
  - concept:XF:public-navigation
replaces:
  - /manual/appearance/navigation
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Public navigation is the row of tabs near the top of every page of your [board](./index.md), such as **Forums** and **Members**, and the links that belong to each tab. Administrators with the **Manage navigation** admin permission control it in the admin control panel, at **Setup > Navigation > Public navigation**. Each tab or link there is called a navigation entry.

## Tabs and their links

Navigation entries form a tree, and an entry's place in the tree decides how it appears:

- **Tabs** are the entries at the top level.
- **Sub-navigation** is the row of links below the tabs. It shows the entries that belong to the selected tab. For **Forums**, these include **New posts**, **Find threads** and **Watched**.
- **Menus** hold the next level down. **Watched** opens a menu with **Watched threads** and **Watched forums**.

The other tabs have an arrow that opens a menu of their links, without leaving the page. On a narrow screen, such as a phone, the tabs and their links move into a menu opened by the button at the left of the navigation bar.

The order of entries at each level comes from their [display order](./display-order.md).

## Which tab is selected

XenForo selects a tab from the page being viewed: **Forums** while someone reads a thread, **Members** on a member's profile. The sub-navigation changes to match.

Some pages, such as a member's account pages, don't belong to any tab. No tab is selected there, and the sub-navigation shows the entries listed under **Default (no selected tab)**, such as **Latest activity** and **Your profile**.

## Who sees an entry

An entry can have a display condition, and XenForo hides the entry from visitors who don't meet it. **Watched** appears only to logged-in members, for example, and **Members** only to people allowed to view the member list. **Home** appears only once you've set the **Home page URL** [option](./options.md), because it links to a page outside the board.

Hiding or turning off an entry also hides everything under it.

A navigation entry is only a link. Hiding it doesn't stop anyone from opening the page it leads to. To do that, use [permissions](../groups-and-permissions/permissions.md).

## What an entry can link to

Each entry has one of three types:

- **Basic** is a link to any address, on your board or elsewhere.
- **Node** links to a [node](../forums/index.md), such as a forum. It can also show the nodes inside that one as the links that belong to it. Only visitors who can view the node see the entry.
- **Callback** runs PHP code to build the entry, and is for developers.

## How nodes fit in

A new node doesn't add anything to the navigation. If you want a forum to have its own tab, add an entry of type **Node**.

Forums, categories, pages and [search forums](../forums/index.md#node-types) also have a **Navigation section** setting, which decides the tab that's selected while someone is in that node. It's normally **Forums**, and nodes inside it use the same tab unless you change them. If you give a forum its own tab, set the forum's **Navigation section** to that tab. Otherwise **Forums** stays selected when visitors go there.

## Entries from XenForo and add-ons

[Add-ons](./add-ons.md) can add entries: [XenForo Media Gallery](../../official-add-ons/media-gallery/index.md) adds a **Media** tab, and also puts links under **What's new**. Disabling the add-on removes its entries.

You can move, turn off or change an entry that came with XenForo or an add-on, but you can't delete it or edit its title on the navigation form. The title is a [phrase](../styles-and-languages/phrases.md), so you rename the entry by changing the phrase. If you change an entry's parent or what it links to, XenForo marks it as customized and keeps your version when XenForo or the add-on is upgraded. You can go back to the original at any time.

## Related

- [Add or edit a navigation entry](../../running/appearance/navigation-and-widgets/add-a-navigation-entry.md)
- [Reorder the navigation](../../running/appearance/navigation-and-widgets/reorder-the-navigation.md)
- [Revert a navigation entry to its default](../../running/appearance/navigation-and-widgets/revert-a-navigation-entry.md)
- [Customize a phrase](../../running/appearance/languages/customize-a-phrase.md): rename a built-in entry
