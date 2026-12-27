---
title: Set resource category permissions
description: Override resource permissions for a category by user group or user.
type: how-to
covers:
  - acp-task:XFRM:set-category-permissions
  - acp-navigation:XFRM:xfrmCategoryPermissions
  - route:XFRM:admin:permissions/resource-categories
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

Resource category permissions change what a [user group](../../../concepts/groups-and-permissions/user-groups.md) or one member can do in one [resource category](../concepts/categories.md), a section of the [Resource Manager](../index.md). Use them when a category needs different rules from the rest, such as one that only staff can add to or only some members can see. You need to be an administrator with the **Manage resources** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Set up resource permissions](./set-up-resource-permissions.md) for all categories first. Those are the global permissions, and a category's permissions are exceptions to them. Someone without **View resources** globally can't open any category, whatever you set on the category, and a permission set to **Never** globally can't be allowed in one.

## Steps

### Change what a group or member can do

1. In the admin control panel, go to **Groups & permissions > Permissions > Resource category permissions**. You can also go to **Resources > Resource categories** and select **Permissions** in the category's row.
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

For example, to let only staff add resources to a category, set **Create resources** to **No** for **Registered** and to **Yes** for the staff group. Your staff are normally in **Registered** too, so don't use **Never**.

If a group can create resources only because of a category's permissions, its members see the **Add resource** button on that category's page, but not on the main **Resources** page.

### Limit who can download one resource

A single resource can't have permissions of its own. Put it in a category of its own instead:

1. [Create a category](./create-a-category.md) and [move the resource](../moderating/move-resources.md) into it.
2. In that category's permissions, set **Download resources** to **No** for **Registered** and for **Unregistered / Unconfirmed**.
3. Set it to **Yes** for the group that may download it, and for your staff.

Others can still see the resource's page. Its author and [team members](../concepts/resource-teams.md) can always download it.

### Make a category private

1. Open the category's permissions as above.
2. Select **Private category**, then select the **Save** button below it. The category is now hidden from everyone, including administrators, unless you've already given them **Yes** for **View resources** in it.
3. Under **User groups**, select a group to let in.
4. Set **View resources** to **Yes**, then select **Save**.
5. Repeat steps 3 and 4 for each group, including your own.

Hiding a category also hides every category inside it, even from people who have **View resources** set to **Yes** in one of those.

## Check that it worked

[Analyze the permissions](../../../running/members/groups-and-permissions/analyze-permissions.md) of a member of the group: use the **Resource category permissions** tab and choose the category. This needs the **Manage users and moderators** admin permission.

## Undo the change

Open the same group or member in the category, set the permission back to **Inherit** and select **Save**. To open up a private category, clear **Private category** and select the **Save** button below it.

## Related

- [About Resource Manager permissions](../concepts/permissions.md)
- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
- [Resource Manager permissions](../reference/permissions.md): every permission and its values
- [Hold resources for approval](./hold-resources-for-approval.md): let members add to a category, but check what they add
