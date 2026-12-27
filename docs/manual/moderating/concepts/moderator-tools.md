---
title: Moderator tools on the front end
description: "Where moderators find their tools: the staff bar, action links, menus and member cards."
type: explanation
covers:
  - concept:XF:moderator-tools-overview
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

XenForo puts moderation tools next to the things they act on, in the same pages that members see. As a [moderator](./moderators.md), you have extra links, buttons and checkboxes that other people don't. Which ones depends on your [permissions](../../concepts/groups-and-permissions/permissions.md), so another moderator's screen can look different from yours. The places below are those of XenForo's default [style](../../concepts/styles-and-languages/styles.md), the design of the board.

## At the top of every page

A thin bar, the [staff bar](../basics/staff-bar.md), runs across the top of the page. Its **Moderator** menu opens the [approval queue](../approvals/index.md), where new content waits for a decision, and [reports](../reports/index.md), the content that members have complained about. When something is waiting, a link with a number appears in the bar too. Administrators also have an **Admin** link there, which opens the admin control panel.

If your board [sends reports to a forum](../reports/reports-in-a-forum.md), the bar and its menu have no **Reports**.

## On a thread

The **•••** button above the first post opens **More options**, the tools for the whole [thread](../../concepts/content/threads-and-posts.md). They include editing, locking, [sticking](../threads/stick-a-thread.md) (keeping it at the top of its forum), moving and deleting it, and **Moderator actions**, a list of what moderators have done to it. See [Thread moderation](../threads/index.md).

If the thread is deleted or awaiting approval, **Undelete** or **Approve** is a button of its own beside **•••**.

## Below a post, comment or message

A row of links under each post acts on that post alone: **Edit**, **Delete**, **Warn** (give a [warning](../warnings/index.md)), **IP** and **Spam** (the [spam cleaner](../members/clean-up-a-spammer.md)), for example. [Profile posts](../profile-posts-and-messages/moderate-profile-posts.md) and the comments on them have a similar row. [Direct messages](../profile-posts-and-messages/moderate-direct-messages.md) have fewer links, and only in the ones you belong to.

On a narrow screen, such as a phone, most of these links are in a **•••** menu in the same place.

**Edit** and **Delete** can appear on your own posts even if you aren't a moderator, because members can be allowed to change what they wrote.

## Checkboxes for several items

A checkbox on each thread in a list, on each post in a thread and on each profile post lets you select several and act on them together. When you select one, a bar opens at the bottom of the screen with the actions you can use. The **Moderation** button on the page shows how many you've selected and opens the bar again. This is called [inline moderation](../basics/inline-moderation.md).

## On a member

Tools for a member, not for something they wrote, are in a menu called **Moderator tools**. It's in two places:

- **On their [profile](../../using/profiles/view-a-profile.md)**, the **Moderator tools** button is at the top.
- **On the card** that appears when you point to their name or avatar, or tap it, the menu is behind the gear icon.

The menu can have **Spam**, **Warn**, **IP addresses**, **Shared IPs**, **Ban member** (or **Edit ban**) and **Edit**. See [Member moderation](../members/index.md). If the member has been warned and you can view warnings, their profile also has a **Warnings** tab.

Some entries are missing for some members. For example, nobody can warn or ban an administrator or another moderator, and **Spam** isn't there for [established members](../members/clean-up-a-spammer.md#before-you-start).

## What isn't on the board

Your own [email notifications](../basics/moderator-email-notifications.md) about reports and approvals are in your account's **Preferences**. The log of what every moderator has done, and tools that change many threads at once, are in the admin control panel, which only [administrators](../../concepts/groups-and-permissions/administrators.md) can open.

## Related

- [A moderation option is missing](../basics/moderator-tool-missing.md): if you can't find a tool described here
- [Moderating a board](../index.md): the guides for each task
- [Moderators](./moderators.md): why moderators have different tools
