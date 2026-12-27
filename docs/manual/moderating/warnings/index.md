---
title: Warnings
description: How warnings and warning points work, what the member sees, and the guides for giving, viewing and ending warnings.
type: explanation
covers:
  - concept:XF:warnings
replaces:
  - /manual/users/discipline/warnings
  - /manual/users/warnings
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A warning is a record on a member's account that they broke a rule of the [board](../../concepts/board/index.md). A [moderator](../concepts/moderators.md) gives one for something the member posted, or for their behavior in general. Most warnings carry points, and an administrator can set XenForo to restrict or [ban](../../running/spam-and-safety/bans-and-warnings/index.md) a member whose points reach a certain number. These guides are for moderators. Administrators set up the warnings and the penalties in the admin control panel: see [Ban, discourage and warn members](../../running/spam-and-safety/bans-and-warnings/index.md).

## What's in a warning

- **A type**, such as "Inappropriate language". Administrators [prepare the types](../../running/spam-and-safety/bans-and-warnings/create-a-warning-type.md) with their usual points and a message to the member. If none fits, a moderator can write a title for a custom warning.
- **Points**, for how serious it is. A warning can also have none, and act only as a record.
- **An expiry date**, when the points stop counting. A warning can also last forever.
- **Notes** for other staff.

A warning type can also put the member in extra [user groups](../../concepts/groups-and-permissions/user-groups.md) until the warning expires, for example a group that can't post.

## How points add up

A member's warning points are the total from all their warnings that haven't expired. Say a member gets 1 point in March and 2 points in April, each lasting three months. They have 3 points from April until the March warning expires, then 2. XenForo checks for expired warnings once an hour. An expired warning stays on the member's record.

A [warning action](../../running/spam-and-safety/bans-and-warnings/create-a-warning-action.md) is a penalty that applies by itself when the total reaches a number the administrator chose. It can ban the member, add them to user groups, or [discourage](../../running/spam-and-safety/bans-and-warnings/index.md) them, which makes the board slow and unreliable for them. The penalty can last until the points fall again, for a set time, or permanently.

A new board has no warning actions, so points are only a tally until an administrator adds one. If you're a moderator, ask an administrator which totals lead to a penalty on your board.

Warning points have nothing to do with **Points** on a member's profile, which come from [trophies](../../concepts/members/trophies.md).

## What the member sees

XenForo doesn't send an alert about a warning. The member finds out only if the moderator [sends a direct message](./send-a-message-with-a-warning.md) or [posts a public warning](./delete-or-annotate-warned-content.md) on the content, or when a penalty takes effect. Members can't normally see their own warnings and points, or anyone else's. See [Removed or edited posts and warnings](../../using/posting/warnings-and-moderator-changes.md) for their side of it.

## Who can give and manage warnings

Each part has its own [permission](../../concepts/groups-and-permissions/permissions.md):

| Permission | Lets a moderator |
| --- | --- |
| **Give warnings on posts** | Warn a member for a post. It can differ between [forums](../../concepts/forums/index.md) |
| **Give warnings on profile posts** | Warn a member for a profile post or a comment on one |
| **Give users warnings directly** | Warn a member from their profile |
| **View warning details** | See members' warnings and points |
| **Delete all warnings** | Expire or delete warnings that others gave, as well as their own |

Administrators and moderators can't be warned, and nobody can warn themselves.

## Give a warning

- [Warn a member for content](./warn-for-content.md): for a post, profile post or comment
- [Warn a member from their profile](./warn-a-member.md): for anything else
- [Delete or annotate warned content](./delete-or-annotate-warned-content.md)
- [Send a message with a warning](./send-a-message-with-a-warning.md)

## Manage warnings

- [View a member's warnings](./view-warnings.md)
- [Expire or delete a warning](./expire-or-delete-a-warning.md)

## Related

- [Ban a member from their profile](../members/ban-a-member.md): when a warning isn't enough
- [Ban a member from replying to a thread](../threads/reply-ban-a-member.md): when the problem is in one thread
- [Reports](../reports/index.md): how members tell you about content that breaks the rules
