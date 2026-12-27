---
title: Set media category permissions
description: Give a user group or one member different gallery permissions in one category, or make it private.
type: how-to
covers:
  - acp-task:XFMG:set-category-permissions
  - acp-navigation:XFMG:xfmgCategoryPermissions
  - route:XFMG:admin:permissions/media-categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Media category [permissions](../../../concepts/groups-and-permissions/permissions.md) change what a [user group](../../../concepts/groups-and-permissions/user-groups.md) or one member can do in one [media category](../concepts/categories.md), a section of the [Media Gallery](../index.md). Use them when a category needs different rules from the rest of the gallery, such as one that only staff can see or add to. You need to be an administrator with the **Manage media gallery** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Set up gallery permissions](./set-up-gallery-permissions.md) for the whole gallery first. A category's permissions are exceptions to those. Someone without **View media gallery** there can't open any category, whatever you set here.

## Steps

### Change what a group or member can do

1. In the admin control panel, go to **Groups & permissions > Permissions > Media category permissions**. You can also go to **Media > Media categories** and select **Permissions** in the category's row.
2. Select the category. Its permissions also apply to the categories inside it, unless one of those sets its own.
3. Choose who the change is for:
   - **A user group:** select it under **User groups**.
   - **One member:** enter their username in **Set permissions for user**, then select **Proceed...**.
4. Choose a value for each permission you want to change:
   - **Inherit** makes no change here.
   - **Yes** allows it here.
   - **No** removes it here for everyone in the group. Only a **Yes** in this category, for the member or another of their groups, brings it back.
   - **Never** removes it here and in every category inside, and no **Yes** can bring it back.
5. Select **Save**.

Your staff are normally in the **Registered** group too. To let only staff upload to a category, set **Add media items** to **No** for **Registered** and to **Yes** for the staff group. In a category for [albums](../concepts/albums.md), members can still add to albums they already have there.

Some permissions are numbers, such as **Maximum file size (MB)**. The highest number that applies to the member wins, so a category can raise a limit you set for the whole gallery but can't lower it. If the whole gallery's **Maximum file size (MB)** is 0, which means no limit, you can set one for the category alone. **Maximum allowed storage (MB)** isn't listed, because it always covers the whole gallery.

### Make a category private

1. Open the category's permissions, as in steps 1 and 2 of [Change what a group or member can do](#change-what-a-group-or-member-can-do).
2. Select **Private category**, then select the **Save** button below it. The category is now hidden from everyone, including administrators.
3. Under **User groups**, select a group to let in.
4. Set **View media gallery** to **Yes**, then select **Save**.
5. Repeat steps 3 and 4 for each group, including your own.

Hiding a category also hides every category inside it, even from people who have **View media gallery** set to **Yes** in one of those.

## Check that it worked

[Analyze the permissions](../../../running/members/groups-and-permissions/analyze-permissions.md) of a member of the group: use the **Media category permissions** tab and choose the category. This needs the **Manage users and moderators** admin permission.

## Undo the change

Open the same group or member in the category, set the permission back to **Inherit** and select **Save**. To open up a private category, clear **Private category** and select the **Save** button below it.

## Related

- [About Media Gallery permissions](../concepts/permissions.md)
- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
- [Media Gallery permissions](../reference/permissions/index.md): every permission and what it does
- [Set upload limits and storage quotas](./set-upload-limits.md)
