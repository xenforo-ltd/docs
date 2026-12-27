---
title: Create a thread prefix
description: Create a prefix members can put before thread titles, choose its style and prefix group, and the forums and user groups that can use it.
type: how-to
covers:
  - acp-task:XF:create-a-thread-prefix
  - acp-navigation:XF:threadPrefixes
  - route:XF:admin:thread-prefixes
  - route:XF:admin:thread-prefixes/group
replaces:
  - /manual/forums/thread-prefixes
  - /manual/forums/threads/thread-prefixes
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A [thread prefix](../../../concepts/content/thread-prefixes.md) is a short label shown before a [thread's](../../../concepts/content/threads-and-posts.md) title, such as "Sold" or "Solved". Members choose one from the list you create, and can select it to see only the threads that have it. A thread can have one prefix at a time. Creating prefixes is a task for an administrator with the **Manage threads and posts** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

If you want your prefixes grouped, create a group before the prefixes that go in it. If you have only a few, go straight to [Create the prefix](#create-the-prefix).

### Create a prefix group

A prefix group is a heading that keeps related prefixes together in the list members choose from.

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Thread properties > Thread prefixes**.
2. Select **Add prefix group**.
3. Enter a **Title**, such as "Status". Members see it.
4. Set **Display order**. Groups with [lower numbers come first](../../../concepts/board/display-order.md), and prefixes without a group come after all of them.
5. Select **Save**.

### Create the prefix

1. Go to **Forums > Thread properties > Thread prefixes**, then select **Add prefix**.
2. Enter a **Title**. This is the text of the label.
3. If the label needs explaining, fill in one or both of these. You can use HTML in them.
   - **Description** appears at the top of every thread that has the prefix. For "Sold", it could say that the item is no longer available.
   - **Prefix usage help** appears to a member who picks the prefix while writing a thread. Use it to say when the prefix is the right choice.
4. In **Display styling**, choose how the label looks. The first choice is plain text with no color. To use your own CSS classes, select **Other** and enter their names.
5. Choose a **Prefix group**, or leave it as **(None)**.
6. Set **Display order**, which places the prefix within its group.
7. In **Usable by user groups**, leave **All user groups** selected, or choose **Selected user groups** and select the [groups](../../../concepts/groups-and-permissions/user-groups.md) that can put this prefix on a thread. Everyone can still see it.
8. In **Applicable forums**, select the forums that offer the prefix. To select more than one, hold Ctrl (Command on a Mac) while you select, or select **Select all** for every forum. While this is **(None)**, members can't use the prefix anywhere.
9. Select **Save**.

## Check that it worked

On the board, open one of the forums you chose and start a thread. Select the prefix menu next to the title box, which reads **(No prefix)** unless the forum has a default prefix. Your prefix is in the list, under its group's heading if it has one. If you chose the user groups that can use it, log in as a member of one of them.

## Undo the change

To stop members using a prefix but keep it on the threads that have it, select it in the **Thread prefixes** list and set **Usable by user groups** to **Selected user groups** with no groups selected. Then select **Save**.

Don't clear **Applicable forums** for this. A thread whose forum no longer offers its prefix loses the prefix the next time someone who can change its title edits its title or first post.

To delete the prefix:

1. In the **Thread prefixes** list, select the delete icon next to it.

   :::danger
   Deleting a prefix removes it from every thread that has it. This can't be undone: a new prefix with the same title isn't put back on those threads.
   :::

2. Select **Delete**.

Deleting a prefix group doesn't delete its prefixes. They become ungrouped. To delete a group, select the delete icon next to its name in the **Thread prefixes** list, then select **Delete**.

## Related

- [Set forums for several prefixes](./make-prefixes-available-in-forums.md): change many prefixes together
- [Require a prefix in a forum](./require-a-prefix.md)
- [Use thread prefixes](../../../using/forums/thread-prefixes.md): what members do
- [Batch update threads](./batch-update-threads.md): put a prefix on threads that already exist
