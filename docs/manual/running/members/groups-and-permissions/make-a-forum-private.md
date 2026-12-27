---
title: Make a forum private
description: Hide a forum or category from everyone, then let in only the user groups or members you choose.
type: how-to
covers:
  - acp-task:XF:make-a-forum-private
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A private forum is hidden from everyone except the [user groups](../../../concepts/groups-and-permissions/user-groups.md) and members you let in. Use one for staff discussion, for example, or for members who pay. The same steps work for a category, a page or any other [node](../../../concepts/forums/index.md) (an item in your board's structure). You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the forum](../../forums-and-content/nodes/create-a-forum.md) if it doesn't exist yet.
- Decide which user groups to let in. If none of them fits, [create a user group](./create-a-user-group.md) and add the members to it.
- Check the category the forum is in. Anyone who can't see the category can't see the forum either, whatever you set on the forum.

## Steps

1. In the admin control panel, go to **Groups & permissions > Permissions > Node permissions**.
2. Select the forum. To make a whole category and everything in it private, select the category instead.
3. Select **Private node**, then select the **Save** button below it. The forum is now hidden from everyone, including you.
4. Under **User groups**, select a group to let in.
5. Next to **View node**, select **Yes**, then select **Save**. You return to the forum's permissions page.
6. Repeat steps 4 and 5 for each group. Include your own staff's groups, such as **Administrative** and **Moderating**: being an administrator or moderator doesn't let anyone in.
7. To let in one member instead of a group, enter their username in **Set permissions for user**, select **Proceed...**, and set **View node** to **Yes** in the same way.

The people you let in can do there whatever they can normally do in your forums, such as start threads and reply. You don't need to set those permissions again.

To hide a forum only from guests (visitors who aren't logged in), let in the **Registered** group.

## Check that it worked

- Log in to the board as a member you let in. The forum is in the forum list.
- Log out, or open the board in a private browser window. The forum isn't in the list, and opening its address shows the login page.

To check any member without logging in as them, [analyze their permissions](./analyze-permissions.md) in this forum and look at **View node**. This needs the **Manage users and moderators** admin permission.

## Undo the change

On the forum's permissions page, clear **Private node** and select **Save**. Everyone who can see your other forums can now see this one and the threads in it. To shut out one group again but keep the forum private, set the group's **View node** back to **Inherit**.

## Related

- [Node permissions](../../../concepts/groups-and-permissions/node-permissions.md): how a private node works
- [Limit who can post in a forum](./let-only-some-groups-post.md): when everyone may read it
- [Create a user upgrade](../user-upgrades/create-a-user-upgrade.md): sell access to a private forum
- [A member can't see a forum or thread](../../../troubleshooting/access/member-cant-see-content.md)
