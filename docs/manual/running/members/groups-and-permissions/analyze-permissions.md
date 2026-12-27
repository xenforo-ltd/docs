---
title: Analyze a member's permissions
description: Find out why a member can or can't do something, on the whole board or in one forum, and which user group is responsible.
type: how-to
covers:
  - acp-task:XF:analyze-permissions
  - acp-navigation:XF:analyzePermissions
  - route:XF:admin:permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 10
---

When a member can or can't do something you didn't expect, the permission analyzer shows why. It lists the final result of every [permission](../../../concepts/groups-and-permissions/permissions.md) for that member, and the value from each [user group](../../../concepts/groups-and-permissions/user-groups.md) that led to it. It's for administrators with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md), and it changes nothing.

## Steps

1. In the admin control panel, go to **Groups & permissions > Permissions > Analyze permissions**.
2. Choose the tab for where the problem is:
   - **Global permissions** for something that isn't tied to a forum, such as sending direct messages.
   - **Node permissions** for something in one forum, category or other [node](../../../concepts/forums/index.md). Forums can have [permissions of their own](../../../concepts/groups-and-permissions/node-permissions.md), so the global result may not apply there.
   - A tab for an add-on's own categories, if you have an add-on that adds one.
3. Enter the member's **Username**. On the **Node permissions** tab, also choose the forum in **Content**. Choose the forum itself, not its category: a category's results show only whether the member can see it.
4. Select **Analyze**. The results appear above the form, grouped under the same headings as the permission forms.
5. Find the permission. The final result is next to its name: **Yes** or **No**, or a number or **Unlimited** for a limit.
6. Select **(Details)** next to the result to see where it came from.

## Read the details

Each line is one value that XenForo took into account:

| Line | Where the value was set |
| --- | --- |
| A group's name | That group's permissions for the whole board |
| **User value** | The member's own permissions for the whole board |
| A node's name, then a group's name | That group's permissions in that node |
| A node's name, then **User value** | The member's own permissions in that node |
| A node's name, then **Content-wide** | The node's **Private node** setting |

To find the cause of a **No**, look for these in order:

1. **A Never on any line.** It overrides everything else. Change it where it was set, or take the member out of that group.
2. **A line for a node that says No**, with no **Yes** for the same node or one inside it. The node may be a category above the forum. If **View node** is **No** in the category, it's **No** in every forum inside it.
3. **"Requires" and the name of another permission.** This one works only with the other, so give the member that one too.
4. **No on every line.** Nothing gives the member the permission. Set it to **Yes** for one of their groups.

To find the cause of an unwanted **Yes**, look for the line that says **Yes**. If a node has one, it counts over the lines for the whole board.

If the results look right but the member still can't do it, check the member's [user state](../../../concepts/members/user-states.md). The analyzer uses the member's groups, but someone whose account isn't **Valid** has only a guest's permissions.

## Related

- [Permission values: Yes, No and Never](../../../concepts/groups-and-permissions/permission-values.md)
- [Set user group permissions](./set-user-group-permissions.md)
- [Set permissions for one member](./set-permissions-for-one-member.md)
- [Set node permissions](./set-node-permissions.md)
- [A member can't see a forum or thread](../../../troubleshooting/access/member-cant-see-content.md)
