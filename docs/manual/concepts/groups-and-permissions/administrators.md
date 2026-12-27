---
title: Administrators and admin permissions
description: How administrators differ from moderators, what a super administrator can do, and how admin permissions limit the rest.
type: explanation
covers:
  - concept:XF:administrators
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

An administrator is a member who can use the [admin control panel](../board/index.md), the separate area where a board is set up and run. There are two types: super administrators, who can do everything there, and regular administrators, who can use only the parts you allow. The person who installs XenForo becomes its first super administrator. Administrators are listed under **Groups & permissions > Staff > Administrators** in the admin control panel.

## Administrators and moderators

The two roles cover different places. Administrators work in the admin control panel: settings, forums, members, appearance. [Moderators](../../moderating/concepts/moderators.md) work on the board itself: editing, moving and deleting other people's posts, and handling reports.

Neither role includes the other. An administrator who isn't also a moderator doesn't get the moderators' tools on the board, and can't see a [private forum](./node-permissions.md) unless they, or one of their [user groups](./user-groups.md), can. Someone who needs both must be added to both lists. The member created when XenForo is installed is added to both.

The **Administrative** user group is separate again: [being in it](./built-in-user-groups.md) doesn't make anyone an administrator.

## Super administrators

A super administrator has every admin permission. Only a super administrator can:

- add, change and remove administrators
- edit the account of another super administrator
- manage the board's API keys, which let other software connect to it
- read the admin log, a record of what administrators do in the control panel.

A board always has at least one administrator. You can't delete your own administrator record or change yourself from a super administrator to a regular one: another super administrator has to do it.

## Regular administrators and admin permissions

An admin permission opens one area of the control panel, such as **Manage styles, style properties, and templates**. Each is on or off for each administrator. They're separate from the [permissions](./permissions.md) that control the board, and can't be given to a user group. Areas that an administrator can't use are left out of their menus.

Some admin permissions reach further than they sound. **Manage users and moderators** allows editing members' accounts and choosing who is a moderator. **Manage user groups** allows changing what any group can do, including the administrator's own. Give these only to people you'd trust with the whole board.

[Add-ons](../board/add-ons.md) can bring admin permissions of their own. After installing one, check whether your regular administrators need them.

:::note[XenForo Cloud]
On XenForo Cloud, there are extra permissions for the file manager and backups. See [XenForo Cloud administrator permissions](../../xenforo-cloud/cloud-administrator-permissions.md).
:::

## Related

- [Add an administrator](../../running/members/staff/add-an-administrator.md)
- [Set an administrator's permissions](../../running/members/staff/set-administrator-permissions.md): also how to remove an administrator
- [Require two-step verification](../../running/members/registration-and-login/require-two-step-verification.md): protect staff accounts with a second step at login
- [View the admin log](../../running/system/logs-and-maintenance/view-the-admin-log.md)
