---
title: Set node permissions
description: Change what a user group or one member can do in one category, forum or other node, and in the nodes inside it.
type: how-to
covers:
  - acp-task:XF:set-node-permissions
  - acp-navigation:XF:forumNodePermissions
  - acp-navigation:XF:nodePermissions
  - route:XF:admin:permissions/nodes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [node](../../../concepts/forums/index.md) is one item in your board's structure, such as a category, a forum or a page. [Node permissions](../../../concepts/groups-and-permissions/node-permissions.md) change what a [user group](../../../concepts/groups-and-permissions/user-groups.md) or one member can do in that node, when it needs to differ from the rest of the board. Setting them is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

Two common uses have their own pages: [make a forum private](./make-a-forum-private.md) and [limit who can post in a forum](./let-only-some-groups-post.md).

## Steps

1. In the admin control panel, go to **Groups & permissions > Permissions > Node permissions**. The same page is at **Forums > Node permissions**. Nodes that already have permissions of their own are highlighted.
2. Select the node. To change several forums at once, select the category they're in: its permissions apply to every node inside it, unless one of those nodes sets its own. **View node** is the exception: whatever hides a category also hides everything inside it.
3. Choose who the change is for:
   - **A user group:** select it under **User groups**.
   - **One member:** enter their username in **Set permissions for user**, then select **Proceed...**. Members who already have permissions here are listed above the box.
4. Find the permission. The **Filter...** box shows only the permissions whose name contains what you type. The sections of moderator permissions start closed when nothing in them is set: select a heading to open one.
5. Choose a value:
   - **Inherit** makes no change here. The result comes from the node above, or from the member's permissions on the whole board.
   - **Yes** allows it here.
   - **No** removes it here for everyone in the group, even if another of their groups allows it across the board. Only a **Yes** on this node, for one of their other groups or for the member, brings it back.
   - **Never** removes it here and in every node inside, and [no **Yes** can bring it back](../../../concepts/groups-and-permissions/permission-values.md).
6. Select **Save**.

:::warning
Your staff are normally in the **Registered** group too. If you set a permission to **No** for **Registered**, set it to **Yes** for your staff's groups on the same node, or they lose it as well.
:::

**Time limit on editing/deleting own posts (minutes)** takes a number instead. The highest number that applies to the member wins, so a node can give them longer to edit but can't give them less time.

## Check that it worked

[Analyze the permissions](./analyze-permissions.md) of a member in the group, using the **Node permissions** tab and the same node. The permission should show the result you wanted. The analyzer needs the **Manage users and moderators** admin permission.

## Undo the change

Open the same group or member on the same node, set the permission back to its earlier value (**Inherit**, if you hadn't set it) and select **Save**.

To clear every value for that group or member on the node, including any set before your change, select **Quick set** at the top of the form, then **Set all to: Inherit**, then **Save**.

## Related

- [Forum permissions](../../../reference/permissions/forum.md): what each permission does
- [Set user group permissions](./set-user-group-permissions.md): for the whole board
- [Add a forum moderator](../staff/add-a-forum-moderator.md): give one member moderator tools in a forum
- [A member can't see a forum or thread](../../../troubleshooting/access/member-cant-see-content.md)
