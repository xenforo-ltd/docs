---
title: Permissions
description: How permissions decide what each person can do, and how values from all of a member's groups and their own settings combine into one result.
type: explanation
covers:
  - concept:XF:permissions
replaces:
  - /manual/access-privileges/permissions
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A permission controls one thing that a person can do or see on your board, such as **Post new thread** or **View member profiles**. Administrators set permissions for [user groups](./user-groups.md), the sets of members on a board, and sometimes for a single member. XenForo combines everything that applies to a person into one result for each permission.

Permissions control the board itself. What an administrator can do in the [admin control panel](../board/index.md) is controlled separately, by [admin permissions](./administrators.md).

## Where permissions are set

Permissions are set at three levels. Each has a page under **Groups & permissions > Permissions** in the admin control panel:

- **User group permissions** apply to everyone in a group, across the whole board. This is where most permissions belong.
- **User permissions** apply to one member, across the whole board. A [moderator's](../../moderating/concepts/moderators.md) board-wide powers are stored here too. If you'd give the same permissions to a second member, use a group instead, because it's easier to see and change later.
- **Node permissions** change the result inside one forum, category or other [node](../forums/index.md). See [Node permissions](./node-permissions.md).

Add-ons can have content permissions of their own, which work in the same way. For example, the XenForo Media Gallery has permissions for each media category.

## How XenForo reaches a result

For each permission, XenForo collects the value set in every group the member is in, primary and secondary, and the value set for that member alone. No group outranks another. The [values](./permission-values.md) decide:

1. If any of them is **Never**, the answer is no.
2. Otherwise, if any of them is **Yes**, the answer is yes.
3. Otherwise, the answer is no.

Suppose Sam is in **Registered**, which has **Upload a profile banner** set to **No**, and in "Supporters", which has it set to **Yes**. Sam can upload a banner, because one **Yes** is enough. Members who are only in **Registered** can't.

It follows that you can't take something away from one member by setting their own permission to **No**: the **Yes** from their group still counts. [**Never**](./permission-values.md) overrides it.

## Permissions with a number

Some permissions are a limit, not a yes or no, such as **Maximum direct message recipients**. The member gets the highest number from any of their groups or their own settings, and **Unlimited** beats any number.

## Permissions that need another permission

A few permissions work only alongside another. For example, **Upload attachments to posts** needs **View attachments to posts**. If the member doesn't have the second, they don't get the first, even where it's set to **Yes**.

## Finding out why

When a member can or can't do something you didn't expect, [analyze their permissions](../../running/members/groups-and-permissions/analyze-permissions.md). XenForo shows the result for each permission, the value from each group that led to it, and any missing permission that it needs.

If everything looks right but a member still has only a guest's permissions, check that their account is [valid](../members/user-states.md).

## Related

- [Set user group permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md)
- [Set permissions for one member](../../running/members/groups-and-permissions/set-permissions-for-one-member.md)
- [Permissions by group](../../reference/permissions/index.md): every permission in XenForo
