---
title: Node permissions
description: How permissions set on a node override global permissions, how child nodes inherit them, and how a private node works.
type: explanation
covers:
  - concept:XF:node-permissions
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Node permissions let the rules in one part of your board differ from the rest. A [node](../forums/index.md) is a forum, category, page or other item in your board's structure. Administrators use node permissions to make a staff-only forum, for example, or an announcements forum where members can read but not post.

[Permissions](./permissions.md) that apply across the whole board are called global permissions. In each node, you can set different values for a [user group](./user-groups.md) or for one member. They're under **Groups & permissions > Permissions > Node permissions** in the [admin control panel](../board/index.md).

## Inheritance

Every node permission starts as **Inherit**, which means "use the result from the level above". For a node at the top of your board's structure, that's the member's global result. For a node inside another, it's the result in the parent node.

A change therefore reaches everything below it. If you set **Post new thread** to **No** for **Registered** in a category, members can't start threads in any forum in that category, unless a forum sets its own value.

## Values set on a node

A **Yes** or **No** on a node replaces the inherited result:

- **Yes** allows the permission here, even if the member doesn't have it elsewhere.
- **No** removes the permission here, even if the member has it elsewhere. If one of the member's groups has **Yes** on this node, that wins.
- **Never** removes it here and in every node below, whatever else is set there.

Because all of a member's groups are considered together, a **No** for one group affects anyone in that group, including people who have the permission through a different group. Staff are normally in **Registered** too. If you set **Post new thread** to **No** for **Registered** in an announcements forum, your staff can't post there either until you set it to **Yes** for their group on that node.

If the inherited result is **Never**, a node can't change it. See [Permission values](./permission-values.md).

One permission here is a number: **Time limit on editing/deleting own posts (minutes)**. The highest number wins, including the inherited one, so a node can raise the limit but not lower it.

## Private nodes

The **View node** permission decides whether someone can see a node at all. Select **Private node** on a node's permissions page and nobody can see it, including administrators, unless **View node** is set to **Yes** on that node for them or one of their groups.

People you let in keep their usual permissions there. If a group can normally start threads and reply, it can do the same in the private forum with no further changes.

Hiding a node hides everything inside it. If someone can't see a category, they can't see its forums, even if a forum inside has **View node** set to **Yes** for them. To let a group into one forum only, make that forum private and leave its category visible.

## Related

- [Make a forum private](../../running/members/groups-and-permissions/make-a-forum-private.md)
- [Limit who can post in a forum](../../running/members/groups-and-permissions/let-only-some-groups-post.md)
- [Set node permissions](../../running/members/groups-and-permissions/set-node-permissions.md)
- [Analyze a member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md): see the result for one member in one node
- [Forum permissions](../../reference/permissions/forum.md)
