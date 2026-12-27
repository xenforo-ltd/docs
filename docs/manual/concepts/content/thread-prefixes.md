---
title: Thread prefixes
description: What prefixes are, how prefix groups organize them, and how they're used to filter thread lists.
type: explanation
covers:
  - concept:XF:thread-prefixes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A thread prefix is a short label shown before a [thread's](./threads-and-posts.md) title, such as "Sold" or "Solved". It tells readers something about the thread before they open it, and lets them list only the threads that have it. Administrators create the prefixes and decide where they're offered. Members choose one when they start a thread.

In a marketplace forum, for example, the prefixes "For sale", "Wanted" and "Sold" let a buyer list only what's for sale, and let a seller change the label once the item has gone.

A thread has one prefix or none. To attach several keywords to a thread, use [tags](../../using/posting/tag-a-thread.md) instead. Members can usually type their own tags, but they can only pick a prefix from your list.

## Where prefixes appear

A prefix is a colored label in the display style you choose for it. It goes wherever the thread's title goes: in thread lists, at the top of the thread, in search results, and in alerts and emails about the thread.

A prefix can also have two pieces of explanatory text:

- **Description** appears at the top of every thread that has the prefix. For "Sold", it could say that the item is no longer available.
- **Prefix usage help** appears to a member who picks the prefix while writing or editing a thread. Use it to say when the prefix is the right choice.

## How prefixes filter threads

- **In a forum**, selecting a prefix in the thread list shows only that forum's threads with the same prefix. The **Filters** menu above the list has the same choice.
- **In search**, the form for searching threads has a **Prefixes** list, where you can select more than one.
- **In a [search forum](../forums/index.md)**, a list of threads that match criteria you set, a prefix can be one of the criteria. The search forum then gathers threads with that prefix from different forums. See [Create a search forum](../../running/forums-and-content/nodes/create-a-search-forum.md).

## Prefix groups

A prefix group is a heading that keeps related prefixes together. With groups named "Status" and "Region", the prefix menu shows the prefixes under those two headings.

Groups only organize the list. They don't let a thread have one prefix from each group, and they don't control who can use a prefix. Deleting a group keeps its prefixes, which become ungrouped.

## Who can use a prefix, and where

Two settings on each prefix decide whether a member is offered it:

- **Applicable forums**: the forums that offer it. A new prefix isn't offered anywhere until you choose at least one.
- **Usable by user groups**: the [user groups](../groups-and-permissions/user-groups.md) that can pick it. Everyone can still see it on threads and filter by it.

Limiting the user groups is how you keep a prefix for staff. If only moderators can use "Resolved", members can't choose it, and they can't remove or change it once a moderator has put it on their thread.

A forum can also have a default prefix, already selected for each new thread, and can [require a prefix](../../running/forums-and-content/threads/require-a-prefix.md).

When a thread is moved to a forum that doesn't offer its prefix, the thread loses the prefix unless the moderator picks another one while moving it. Moving the thread back doesn't restore the old prefix.

## Prefixes in suggestion forums

In a [suggestion forum](../forums/suggestion-forums.md), prefixes do more than label. You choose which ones mean that a suggestion has been implemented or closed, and giving a suggestion one of those prefixes stops [voting](./content-voting.md) on it.

## Related

- [Create a thread prefix](../../running/forums-and-content/threads/create-a-thread-prefix.md)
- [Set forums for several prefixes](../../running/forums-and-content/threads/make-prefixes-available-in-forums.md)
- [Use thread prefixes](../../using/forums/thread-prefixes.md): how members pick and filter by them
- [Change the prefix on several threads](../../moderating/threads/apply-a-prefix.md)
- [Create resource prefixes](../../official-add-ons/resource-manager/running/create-resource-prefixes.md): the same idea in XenForo Resource Manager
