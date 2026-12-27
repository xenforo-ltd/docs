---
title: The built-in user groups
description: The four user groups every board starts with (Unregistered / Unconfirmed, Registered, Administrative and Moderating) and what each is for.
type: explanation
covers:
  - concept:XF:built-in-user-groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Every XenForo board starts with four [user groups](./user-groups.md), the sets of members that [permissions](./permissions.md) are given to. As an administrator, you can rename these four and change their permissions, but you can't delete them. The names below are the ones they start with.

## Unregistered / Unconfirmed

This group stands for people who don't have a working account yet:

- **guests**, who are visitors that aren't logged in
- **members whose account isn't valid**, such as those who haven't confirmed their email address, are waiting for approval or have been disabled. See [User states](../members/user-states.md).

A member in the second case still belongs to their usual groups, but XenForo ignores those groups' permissions and applies this group's until the account is valid. If a new member says they can't post, this is a likely reason.

To begin with, the group can view the board, its [forums](../forums/index.md) and [threads](../content/threads-and-posts.md), and members' profiles, and can use the contact form. It can't post. Guests are also refused some actions that need an account, whatever this group's permissions say.

## Registered

This is the primary group of every new member, and it holds what an ordinary member can do. To begin with, that includes starting threads, replying, [reacting](../content/reactions.md), sending [direct messages](../../using/direct-messages/index.md), and uploading [attachments](../system/attachments-and-file-storage.md) and an avatar.

Leave all members in this group, including your staff. What you allow here applies to everyone who has an account.

## Administrative and Moderating

These two groups are for your staff. They add a few conveniences to what **Registered** allows, such as direct messages with any number of recipients and no wait between posts. Their members also get the title "Administrator" or "Moderator" under their name, unless they have a custom title.

Being in these groups doesn't make someone an administrator or a moderator. The groups don't give access to the admin control panel or to moderation tools. Those come from being added as an [administrator](./administrators.md) or a [moderator](../../moderating/concepts/moderators.md), which are separate lists. When you add someone to one of those lists, you can choose the matching group at the same time. It isn't chosen for you.

The staff groups are useful for giving all of your staff something together, such as access to a [private staff forum](../../running/members/groups-and-permissions/make-a-forum-private.md).

## Related

- [Add an administrator](../../running/members/staff/add-an-administrator.md)
- [Add a super moderator](../../running/members/staff/add-a-super-moderator.md)
- [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md)
- [Create a user group](../../running/members/groups-and-permissions/create-a-user-group.md): when you need a fifth
