---
title: User groups
description: What user groups are, how a member's primary group and secondary groups work together, and how groups decide permissions and display styling.
type: explanation
covers:
  - concept:XF:user-groups
replaces:
  - /manual/access-privileges/groups-permissions
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

A user group is a named set of members. It does two jobs: it gives its members [permissions](./permissions.md), which decide what they can do, and it can change how their names, titles and banners look. Administrators create groups and choose who is in them, under **Groups & permissions > User groups** in the [admin control panel](../board/index.md).

A group works best as a role: "registered member", "moderator", "supporter". Most people have more than one role, so a member can be in several groups at once.

## Primary and secondary groups

Every member has exactly one primary group and any number of secondary groups. On the page where you [edit a member](../../running/members/users/edit-a-member.md), the primary group is labeled **User group**, and the others are ticked under **Secondary user groups**.

The two kinds count equally. XenForo combines the permissions of all of a member's groups, and a primary group has no priority over a secondary one. It exists so that everyone is in at least one group.

New members get [**Registered**](./built-in-user-groups.md) as their primary group. Keep it that way for everyone, staff included, and add other roles as secondary groups. **Registered** then holds what every member can do, and each other group needs only its extras. For example, a "Supporters" group might allow direct messages with more recipients and leave every other permission at **No**, because its members already have the rest from **Registered**.

## How members join and leave groups

An administrator can change a member's groups by hand. XenForo can also add secondary groups itself:

- when a member meets the conditions of a [user group promotion](./user-group-promotions.md)
- while they have a [user upgrade](../members/user-upgrades-and-payments.md), which is usually something they've paid for
- while they're an [administrator](./administrators.md) or a [moderator](../../moderating/concepts/moderators.md), if you chose groups to add them to
- while they have a [warning](../../moderating/warnings/index.md) that adds a group, or a [ban](../../running/spam-and-safety/bans-and-warnings/index.md) if you've chosen a group for banned members with the **Add user group on ban** option in **Setup > Options > User discouragement and discipline**

When the reason ends, XenForo takes the member out of those groups again, unless another of these reasons still puts them there. For a promotion or a user upgrade, this applies even if an administrator had also added the member to the group by hand.

## Names, titles and banners

A group can set three things about how its members appear:

- **User title override**: the [title](../members/user-titles.md) shown under the member's name. A custom title set for that one member replaces it.
- **Username CSS**: styling for the member's name, such as a color.
- **User banner text**: a label shown under the name, for example beside posts.

The title and the name styling come from one group only: the member's group with the highest **Display styling priority**, a number set on each group's edit page. If that group leaves one of them empty, XenForo doesn't look for it in the member's other groups. A group that you want to be noticed therefore needs a higher number than the rest.

Banners are different. By default, members show the banners of all their groups, highest priority first. The **User banners** option, in **Setup > Options > User options**, can limit this to one.

## Related

- [Create a user group](../../running/members/groups-and-permissions/create-a-user-group.md)
- [Style a user group's names and banners](../../running/members/groups-and-permissions/style-a-user-group.md)
- [Change a member's user groups](../../running/members/groups-and-permissions/promote-or-demote-a-member.md)
- [Batch update members](../../running/members/users/batch-update-members.md): change the groups of many members at once
- [Delete a user group](../../running/members/groups-and-permissions/delete-a-user-group.md)
