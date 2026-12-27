---
title: A member can't see a forum or thread
description: Find which permission hides a forum, thread or feature from a member, and change it.
type: troubleshooting
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A member says that a [forum](../../concepts/forums/index.md) is missing from the forum list, or that a [thread](../../concepts/content/threads-and-posts.md) others can read shows "You do not have permission to view this page or perform this action." The cause is usually a [permission](../../concepts/groups-and-permissions/permissions.md), a setting that decides what each member can see and do. Permissions come mostly from the [user groups](../../concepts/groups-and-permissions/user-groups.md) a member is in, so people on the same board can see different things. Finding the cause takes an [administrator](../../concepts/groups-and-permissions/administrators.md).

## Before you start

- You need the **Manage users and moderators** admin permission to find the cause, **Manage nodes** to change a forum's permissions, and **Manage user groups** to change a group's global permissions. A [node](../../concepts/forums/index.md) is one entry in the forum list, such as a forum or a category.
- Ask the member for the address of the page and the exact message.
- Check that the forum isn't [private](../../running/members/groups-and-permissions/make-a-forum-private.md) on purpose.

## Check the member's account

1. If the message is "You must be logged-in to do that.", the member isn't logged in. Ask them to log in. If they already have, see [You can't log in or stay logged in](./cannot-stay-logged-in.md).
2. In the admin control panel, go to **Users > Search for users**, [find the member](../../running/members/users/find-a-member.md) and open their account.
3. Look at **User state**. If it isn't **Valid**, the member has only a guest's permissions, whatever groups they're in. [User states](../../concepts/members/user-states.md) says how each state ends.
4. Look at **User group** and **Secondary user groups**. If the forum is only for a certain group, check that the member is in it. If not, [add them](../../running/members/users/edit-a-member.md).

Ask the member to reload the page. If this was the cause, they can now open it. To undo the fix, set the field back to what it was.

## Check the forum's permissions

1. Go to **Groups & permissions > Permissions > Analyze permissions**, and select the **Node permissions** tab.
2. Enter the member's **Username**, choose the forum in **Content**, then select **Analyze**.
3. Look at the three permissions in the table below. Select **(details)** next to any that says **No**, to see where the value comes from. [Analyze a member's permissions](../../running/members/groups-and-permissions/analyze-permissions.md) explains each line.
4. Go to **Groups & permissions > Permissions > Node permissions**, and select the forum. If the **No** comes from a category above it, select that category.
5. Under **User groups**, select a group the member is in, set the permission to **Yes**, then select **Save**. This lets in everyone in that group. To let in only this member, use **Set permissions for user** instead.

| Permission | What the member sees when it's **No** |
| --- | --- |
| **View node** | The forum isn't in the forum list, and its address shows the permission message. |
| **View threads by others** | The forum opens, but lists only the member's own threads. |
| **View thread content** | The forum lists its threads, but opening one shows the permission message. |

If the details show **Never**, a **Yes** can't override it. Change the **Never** where it was set. See [Permission values: Yes, No and Never](../../concepts/groups-and-permissions/permission-values.md).

Analyze the member again: the permission should say **Yes**. On a board with many user groups, that can take a few moments. To undo the fix, set the permission back to its old value, usually **Inherit**.

If the member can't use a feature, such as direct messages, use the **Global permissions** tab instead, and [change the group's permissions](../../running/members/groups-and-permissions/set-user-group-permissions.md). To undo the fix, set the permission back to its old value.

## Check whether the thread was removed

If the message is "The requested thread could not be found.", the thread has been deleted or is waiting for approval, or the address is wrong. A [moderator](../../moderating/concepts/moderators.md) of the forum can usually still see it in the first two cases.

1. Open the thread as a moderator.
2. If it was deleted by mistake, [undelete it](../../moderating/threads/undelete.md). If it's waiting for approval, [approve it](../../moderating/approvals/approve-threads-and-posts.md).

The member can now open the thread. To undo the fix, delete or unapprove it again. A permanently deleted thread can't be brought back from within XenForo.

## Check for something hidden from a list

If the address opens the forum or thread, but the member can't find it in a list, they have permission to see it. Something else is leaving it out:

- **A forum:** go to **Forums > Nodes**, select the forum, select **Display in the node list** and save.
- **An older thread:** the forum may list only recent threads. The member can select **Show older items** on the last page of the list. To list them for everyone, change [**Thread list date limit**](../../running/forums-and-content/nodes/set-a-forums-default-sort-order.md) when you edit the forum.
- **A filtered list:** active filters appear above the threads. The member can select one to remove it.
- **A thread by someone the member ignores:** they can select **Show ignored content**, or [stop ignoring that person](../../using/profiles/ignore-a-member.md).

The forum or thread should now be in the list. To undo a change to a forum, set the field back.

## If none of these fixed it

Note your XenForo version, the page's address, the exact message and what the permission analyzer shows, then see [Get help with XenForo](../../get-started/get-help.md).

## Related

- [Node permissions](../../concepts/groups-and-permissions/node-permissions.md): how a forum gets its permissions from the category above it
- [Set node permissions](../../running/members/groups-and-permissions/set-node-permissions.md)
- [You can't post or reply](../../using/posting/cant-post-or-reply.md): when the member can see the thread but not answer
