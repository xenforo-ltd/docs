---
title: Set user group permissions
description: Choose Yes, No or Never for each global and content permission of a user group.
type: how-to
covers:
  - acp-task:XF:set-user-group-permissions
  - acp-navigation:XF:userGroupPermissions
  - route:XF:admin:permissions/user-groups
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A [permission](../../../concepts/groups-and-permissions/permissions.md) is one thing that a person may or may not do on your [board](../../../concepts/board/index.md), such as **Post new thread**. Set permissions on a [user group](../../../concepts/groups-and-permissions/user-groups.md), a named set of members, to change what everyone in it can do. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- If you plan to use **Quick set**, which changes many permissions at once, [back up your board](../../../installing/back-up-and-move/back-up.md). On XenForo Cloud, [back up now](../../../xenforo-cloud/backups/back-up-now.md) instead.
- Choose the right group. For something every member should have, that's **Registered**. For guests, and members whose account isn't confirmed, it's **Unregistered / Unconfirmed**. Guests can't do some things whatever you set. See [The built-in user groups](../../../concepts/groups-and-permissions/built-in-user-groups.md).
- Write down any values you're about to change. XenForo doesn't keep the old ones.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > Permissions > User group permissions**.

2. Select the group. Its permissions are listed in sections, such as **General permissions** and **Forum permissions**. [Add-ons](../../../concepts/board/add-ons.md) can add their own.

3. Find the permission. You can type part of its name in the **Filter...** box above the list. Sections of moderator permissions are closed when nothing in them is set. Select a section's heading to open it.

4. Choose a value:
   - **Yes** allows it.
   - **No** means this group doesn't give it. A member can still have it from another group.
   - **Never** refuses it, even if another group says **Yes**. Don't use **Never** in **Registered**: everyone with an account is normally in that group, including you.

5. If the permission is a limit, such as **Maximum direct message recipients**, enter a number or select **Unlimited**. A member in several groups gets the highest limit, and 0 means this group adds nothing.

   :::danger
   **Quick set** overwrites every permission it covers. After you save, XenForo can't bring back the old values.
   :::

6. To change many permissions together, select **Quick set**, then **Set all to: Yes**, **Set all to: No** or **Set all to: Never**. The button above the list changes every permission on the page, and the one inside a section changes only that section.

7. Select **Save**.

The settings under **Forum permissions** apply in every forum. To allow or refuse something in one [forum](../../../concepts/forums/index.md) only, [set node permissions](./set-node-permissions.md) there instead.

The same permissions are on the group's edit page, under **Groups & permissions > User groups**. Changing them in either place has the same effect.

## Allow links but not images

You can't do this with permissions. No permission controls links or images in posts. Setting **Upload attachments to posts** to **No** stops a group from uploading images, but its members can still show an image that's on another website.

These come closest:

- **Limit images for everyone.** **Maximum images per message**, in **Setup > Options > Messages**, applies to every group. The lowest limit is 1, because 0 means no limit.
- **Check the group's posts first.** Set **Submit content without approval** to **Never** for the group, and a moderator [approves or deletes each post](../../../moderating/approvals/approve-threads-and-posts.md).

Signatures are different: they have separate **Allow links** and **Allow images** permissions, under **Signature permissions**.

## Check that it worked

[Analyze the permissions](./analyze-permissions.md) of a member of the group. XenForo shows the final result for each permission and the value that each of their groups gave. The analyzer needs the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). For more on how those combine, see [Permission values](../../../concepts/groups-and-permissions/permission-values.md).

## Undo the change

Set the permissions back to the values you wrote down, then save. If you used **Quick set** by mistake and haven't saved, leave the page or reload it.

## Related

- [Permissions by group](../../../reference/permissions/index.md): every permission in XenForo
- [Set permissions for one member](./set-permissions-for-one-member.md)
- [Set an administrator's permissions](../staff/set-administrator-permissions.md): access to the admin control panel is separate
