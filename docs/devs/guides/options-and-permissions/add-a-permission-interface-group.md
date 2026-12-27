---
title: Add a permission interface group
description: Choose the heading that your add-on's permissions are listed under when administrators edit them.
type: how-to
covers:
  - extension-point:XF:permission-interface-group
  - route:XF:admin:permission-definitions/interface-groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A permission interface group is a heading that [permissions](../../../manual/concepts/groups-and-permissions/permissions.md) are listed under when an administrator edits them, such as **Forum permissions**. As an add-on developer, add one so that administrators can find your add-on's permissions together.

It affects only how permissions are displayed. Your code never uses it: `hasPermission()` takes the permission group, which is part of a [permission's ID](./add-a-permission.md) and isn't the same thing as an interface group.

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The examples use the add-on ID `Demo/Example`. The **Development** menu appears only in development mode, and needs no admin permission of its own.
- Decide whether you need two groups. XenForo keeps permissions meant for moderators under a separate heading, such as **Forum moderator permissions**, because it also offers them when an administrator adds or edits a [moderator](../../../manual/moderating/concepts/moderators.md).
- To check the result, you need the **Manage user groups** admin permission.

## Steps

Add the group in the admin control panel or from the command line.

### In the admin control panel

1. Go to **Development > Permissions > Permission definitions**.
2. Select **Add interface group**.
3. In **Interface group ID**, enter an ID of up to 50 letters, numbers and underscores, such as `demoExamplePermissions`.
4. Enter a **Title**, which is the heading administrators see, such as "Example permissions".
5. Enter a **Display order**. Groups are listed from the lowest number to the highest, and XenForo's own groups use 1 to 205.
6. If the group is for moderators, select **This interface group contains moderator permissions**. Flag permissions in it then appear on the form for adding or editing a moderator. Integer permissions don't.
7. In **Add-on**, select your add-on.
8. Select **Save**.

### From the command line

Run this in the board's root directory, where `cmd.php` is. For a moderator group, add `--moderator`:

```bash
php cmd.php xf-make:permission-interface-group Demo/Example:demoExamplePermissions \
  --title="Example permissions" --order=1000
```

The output includes `Permission interface group 'demoExamplePermissions' created.`

## Check that it worked

The group is listed at **Development > Permissions > Permission definitions**. Administrators don't see it until it contains a permission: [add one](./add-a-permission.md), then go to **Groups & permissions > Permissions > User group permissions** and select a user group. Your heading is there, with the permission under it.

## Undo the change

Move the group's permissions to another interface group, or delete them: go to **Development > Permissions > Permission definitions** and select each permission to change its **Interface group** or delete it. XenForo refuses to delete a group that still contains permissions.

Then go to **Development > Permissions > Permission definitions**, select **Edit** in the group's heading, select **Delete** and confirm.

## Related

- [Add a permission](./add-a-permission.md): the next step
- [Permissions by group](../../../manual/reference/permissions/index.md): XenForo's own permissions, under their interface groups
- [Add a content moderator handler](../moderation/add-a-moderator-handler.md): let administrators appoint moderators for your content
