---
title: Set up user groups and permissions
description: Create user groups, set what each group, member and forum allows, and move members between groups.
type: explanation
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

A [user group](../../../concepts/groups-and-permissions/user-groups.md) is a named set of members, such as "Registered" or "Supporters". A [permission](../../../concepts/groups-and-permissions/permissions.md) is one thing that a person may or may not do, such as starting a [thread](../../../concepts/content/threads-and-posts.md). You give permissions to groups, and members get them by being in a group. These guides are for administrators, who do this work under **Groups & permissions** in the [admin control panel](../../system/admin-control-panel/index.md).

Every [board](../../../concepts/board/index.md) starts with [four groups](../../../concepts/groups-and-permissions/built-in-user-groups.md): one for guests, one for all members and two for staff. Many boards need no others. Add a group when some members should be able to do more, or less, than everyone else.

Before you change a permission, read about [Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md). Most members are in more than one group, and these values decide what happens when the groups disagree.

## Create and change groups

- [Create a user group](./create-a-user-group.md)
- [Style a user group's names and banners](./style-a-user-group.md): make a group's members stand out by name color, title or label
- [Delete a user group](./delete-a-user-group.md)

## Choose what people can do

Set a permission on a group where you can. Use one member's own permissions, or a single forum's, for the exceptions.

- [Set user group permissions](./set-user-group-permissions.md): for everyone in a group, across the whole board
- [Set permissions for one member](./set-permissions-for-one-member.md)
- [Set node permissions](./set-node-permissions.md): for one [forum, category or other node](../../../concepts/forums/index.md)
- [Make a forum private](./make-a-forum-private.md): let only chosen groups see it
- [Limit who can post in a forum](./let-only-some-groups-post.md): let everyone read it, but only some post

## Move members between groups

- [Edit a member](../users/edit-a-member.md): change one member's groups by hand
- [Batch update members](../users/batch-update-members.md): change the groups of many members at once
- [Promote members automatically](./promote-members-automatically.md): add members to a group when they meet conditions you choose
- [Promote or demote a member](./promote-or-demote-a-member.md): apply or remove one of those promotions yourself

## Find out why someone can or can't do something

- [Analyze a member's permissions](./analyze-permissions.md): see the result for each permission, and which group it came from

## Related

- [User groups and permissions](../../../concepts/groups-and-permissions/index.md): how they work
- [Add administrators and moderators](../staff/index.md): being in a staff group doesn't give anyone access to the admin control panel
- [Permissions by group](../../../reference/permissions/index.md): what each permission is called
