---
title: Moderators
description: What super moderators and forum moderators can do, where their tools appear, and how their permissions combine with groups.
type: explanation
covers:
  - concept:XF:moderators
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A moderator is a member who helps to run a [board](../../concepts/board/index.md) by dealing with what other members post. An administrator gives them the role and chooses what they can do. This page is for moderators who want to know why they have the tools they have, and for administrators deciding who to appoint.

Moderators work on the board itself. The role doesn't open the admin control panel, which is for [administrators](../../concepts/groups-and-permissions/administrators.md). One person can be both.

## Super moderators and forum moderators

There are two types of moderator:

- **A super moderator** looks after the whole board. Their tools for [threads and posts](../../concepts/content/threads-and-posts.md) work in every [forum](../../concepts/forums/index.md) they can see, unless that forum has [permissions of its own](../../concepts/groups-and-permissions/node-permissions.md) that take them away.
- **A forum moderator** looks after one forum, or a category and the forums inside it. Their tools for threads and posts work only there. The same person can moderate several forums, with different tools in each.

The admin control panel lists forum moderators under **Content moderators**.

The difference is only about threads and posts. A forum moderator's other tools, such as those for banning members, giving warnings on [profile posts](../profile-posts-and-messages/index.md) or viewing IP addresses, work across the whole board. An administrator who wants someone to look after one forum and nothing else has to leave those out.

## What a moderator can do

Neither type comes with a fixed set of powers. The administrator selects each one, and none is selected to begin with. They come in four groups:

| Permission group | What it covers |
| --- | --- |
| [**General moderator permissions**](../../reference/permissions/general-moderator.md) | Members: warnings, bans, spam, IP addresses, new accounts |
| [**Forum moderator permissions**](../../reference/permissions/forum-moderator.md) | Threads and posts |
| [**Direct message moderator permissions**](../../reference/permissions/direct-message-moderator.md) | Messages and participants in direct messages the moderator is in |
| [**Profile post moderator permissions**](../../reference/permissions/profile-post-moderator.md) | Profile posts and their comments |

[Add-ons](../../concepts/board/add-ons.md) such as the XenForo Media Gallery bring more.

Some things come with the role itself, whatever is selected:

- the **Moderator** menu at the top of the page, with the [approval queue](../approvals/index.md) and [reports](../reports/index.md), though each moderator sees only the items they're allowed to deal with
- a record of what they do to other people's threads, posts and profile posts, in the [moderator log](../../running/system/logs-and-maintenance/view-the-moderator-log.md)
- protection from other moderators, who can't warn, ban or [spam clean](../members/clean-up-a-spammer.md) them, or edit their profile. Administrators have the same protection.

**Display user as staff** is a separate setting, on the moderator's form in the admin control panel, that an administrator normally leaves on for moderators. It lists them publicly as staff, and means that other members can't [ignore](../../using/profiles/ignore-a-member.md) them, report their profile or [ban them from a thread](../threads/reply-ban-a-member.md). Their posts can still be reported.

## How the permissions combine

A moderator's [permissions](../../concepts/groups-and-permissions/permissions.md) are set for that one member. XenForo adds them to the permissions from the member's [user groups](../../concepts/groups-and-permissions/user-groups.md). This has some effects that can surprise people:

- **A group can give moderation tools.** If a user group has **Delete any post** set to **Yes**, everyone in it can delete posts, moderator or not. Leaving the permission out for one moderator doesn't take it away if their group has it.
- **A group can block them.** If any of the member's groups has a permission set to [**Never**](../../concepts/groups-and-permissions/permission-values.md), selecting it for the moderator has no effect.
- **Some tools need the role as well.** Banning a member, approving new accounts and opening reports or the approval queue work only for people set up as moderators, even if a group has the permission.
- **The Moderating group isn't the role.** Putting someone in that [built-in group](../../concepts/groups-and-permissions/built-in-user-groups.md) doesn't make them a moderator.
- **Private forums stay private.** Being a moderator, even of that forum, doesn't let someone in. They need [permission to see it](../../concepts/groups-and-permissions/node-permissions.md).

Suppose Sam is a forum moderator of "Support", with **Delete any post** and **Ban users** selected. Sam can delete posts in Support and nowhere else, but can ban a member from the whole board.

## Related

- [Add a super moderator](../../running/members/staff/add-a-super-moderator.md)
- [Add a forum moderator](../../running/members/staff/add-a-forum-moderator.md)
- [Moderator tools on the front end](./moderator-tools.md): where the tools are
- [A moderation option is missing](../basics/moderator-tool-missing.md)
