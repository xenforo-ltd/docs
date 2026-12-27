---
title: Limit who can post in a forum
description: Make a forum where everyone can read but only some user groups can start threads or reply, such as an announcements forum.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

In some forums, you want everyone to read but only some people to post. The usual example is an announcements forum, where only staff start [threads](../../../concepts/content/threads-and-posts.md). You do this with [node permissions](../../../concepts/groups-and-permissions/node-permissions.md), which change what a [user group](../../../concepts/groups-and-permissions/user-groups.md) can do in one forum. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the forum](../../forums-and-content/nodes/create-a-forum.md) if it doesn't exist yet.
- Decide which groups may post, and check that the right members are in them. For staff, these are usually **Administrative** and **Moderating**.
- Decide whether other members may reply to threads they can't start.

## Steps

First stop everyone posting, then allow the groups you chose:

1. In the admin control panel, go to **Groups & permissions > Permissions > Node permissions**, then select the forum.
2. Under **User groups**, select **Registered**. Every member is normally in this group.
3. Set **Post new thread** to **No**.
4. If members shouldn't reply either, set **Post replies** to **No**. To let them comment, leave it at **Inherit**.
5. Select **Save**. Nobody in **Registered** can post here now, including your staff.
6. Under **User groups**, select a group that may post. Set **Post new thread** and **Post replies** to **Yes**, then select **Save**.
7. Repeat step 6 for each group that may post.

Use **No** and not **Never** in step 3. [**Never**](../../../concepts/groups-and-permissions/permission-values.md) would also override the **Yes** you give your staff.

If you've allowed guests to post on your board, make the same changes for the **Unregistered / Unconfirmed** group.

## Check that it worked

- Log in as a member who isn't in a group you allowed, and open the forum. There's no **Post thread** button at the top (some [forum types](../../../concepts/forums/forum-types.md) use another label, such as **Post question**), and below the thread list it says "You have insufficient privileges to post threads here."
- Log in as a member of a group you allowed. The **Post thread** button is there.

To check a member without logging in as them, [analyze their permissions](./analyze-permissions.md) in this forum and look at **Post new thread** and **Post replies**. This needs the **Manage users and moderators** admin permission.

## Undo the change

On the same page, select each group you changed, set both permissions back to **Inherit** and select **Save**.

## Related

- [Make a forum private](./make-a-forum-private.md): when others shouldn't read it either
- [Set node permissions](./set-node-permissions.md): change any other permission in one forum
- [Lock or unlock a thread](../../../moderating/threads/lock-a-thread.md): stop replies in one thread
- [Edit a node](../../forums-and-content/nodes/edit-a-node.md): close a forum to everyone, staff included, by clearing **Allow new messages to be posted in this forum**
- [Require approval for posts in a forum](../../forums-and-content/nodes/require-approval-in-a-forum.md): let members post, but check it first
