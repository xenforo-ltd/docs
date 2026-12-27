---
title: Add administrators and moderators
description: Choose between an administrator and a moderator, find the guide for adding one, and keep staff accounts safe.
type: explanation
covers: []
replaces:
  - /manual/access-privileges/staff
verified: "2.3.15@0d08fab"
sidebar_position: 1
---

Staff are the members who help you run your board. XenForo has two staff roles, and only a member you add to a role gets its powers. These pages are for administrators who are adding staff, changing what they can do or removing them.

## Which role to give

| Role | What they do | Where they work |
| --- | --- | --- |
| [Administrator](../../../concepts/groups-and-permissions/administrators.md) | Change settings, forums, members' accounts and the board's appearance | The [admin control panel](../../system/admin-control-panel/index.md) |
| [Moderator](../../../moderating/concepts/moderators.md) | Edit, move and delete what members post, and deal with reports | The board itself |

The roles are separate. Making someone an administrator doesn't give them moderation tools, and a moderator can't open the admin control panel. Add someone to both if they need both. The member created when XenForo was installed already has both.

[User groups](../../../concepts/groups-and-permissions/user-groups.md) are separate again. Putting someone in the **Administrative** or **Moderating** group doesn't make them an administrator or a moderator.

## Administrators

Only a super administrator, an administrator with access to everything, can do these tasks:

- [Add an administrator](./add-an-administrator.md)
- [Set an administrator's permissions](./set-administrator-permissions.md): choose which parts of the control panel they can use, or remove their access

## Moderators

An administrator with the **Manage users and moderators** permission can do these tasks:

- [Add a super moderator](./add-a-super-moderator.md): someone who moderates the whole board
- [Add a forum moderator](./add-a-forum-moderator.md): someone who moderates one forum or category
- [Edit or remove a moderator](./edit-or-remove-a-moderator.md)

## Safer staff accounts

Someone who gets into a staff account can change or delete other people's content, so protect these accounts more carefully than others:

- Give each person only the permissions their work needs, and remove access when they stop helping.
- Ask staff to use a password that they don't use anywhere else.
- [Require two-step verification](../registration-and-login/require-two-step-verification.md), so that a stolen password isn't enough to log in.

## Related

- [Moderating a board](../../../moderating/index.md): what moderators do each day
- [View the admin log](../../system/logs-and-maintenance/view-the-admin-log.md): see what administrators have changed
- [View the moderator log](../../system/logs-and-maintenance/view-the-moderator-log.md): see what moderators have done
- [Create a user group](../groups-and-permissions/create-a-user-group.md): give your staff something in common, such as a private forum
