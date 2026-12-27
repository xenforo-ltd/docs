---
title: See who is online
description: View current visitors, filtered by members, guests and robots, and what they are viewing.
type: how-to
covers:
  - feature:XF:online-list
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 15
---

The **Current visitors** page lists who is on the board now and what each person is looking at. Anyone whose [user group](../../concepts/groups-and-permissions/user-groups.md) has the **View member lists** [permission](../../concepts/groups-and-permissions/permissions.md) can open it. This can include guests (visitors who aren't logged in).

A visitor is on the list if they opened a page or did something on the board in the last 15 minutes, unless the administrators have changed that time. Someone can stay on the list for a while after leaving.

Members can [hide their online status](../settings/hide-your-online-status.md), which keeps them off the list, or hide only what they're viewing. You always see yourself. Staff who can [bypass privacy settings](../../moderating/concepts/bypassing-member-privacy.md) see everyone.

The **Online statistics** block at the side counts members and guests, but not robots. XenForo recognizes only robots that identify themselves. It counts any others as guests, and you can't leave those out of the number. If there are a lot, see [If most of your visitors are bots](../../troubleshooting/errors/board-is-slow.md#if-most-of-your-visitors-are-bots). The block's total can be higher than the number of people you see, because it includes hidden members.

## Steps

1. Open the page in one of these ways:
   - In the navigation at the top of the page, open the menu next to **Members** and select **Current visitors**. On a narrow screen, select the menu button at the left of the navigation bar first.
   - On the forum list, select the title of the **Members online** block, if the board shows it.
2. Select a tab to choose who to list:
   - **Everyone**: all visitors.
   - **Members**: people who are logged in.
   - **Guests**: people who aren't logged in. They have no name on the list.
   - **Robots**: programs that read the board automatically, such as those that search engines use.
3. Read the last line of each entry. It says what the visitor last opened, such as "Viewing thread" with a link to the [thread](../../concepts/content/threads-and-posts.md), and when. "Viewing unknown page" means XenForo can't show you what it was.

The most recent visitors come first. To see the list change, reload the page.

## Check that it worked

If you're logged in, you're on the **Members** tab yourself.

## Related

- [Hide your online status](../settings/hide-your-online-status.md)
- [Browse the members list](./members-list.md): find a member who isn't online
- [View a member's profile](./view-a-profile.md): see when a member was last on the board
