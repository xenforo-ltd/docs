---
title: Require a prefix in a forum
description: Choose a forum's available prefixes and default prefix, and make members pick a prefix for every new thread.
type: how-to
covers:
  - acp-task:XF:require-a-thread-prefix
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A [forum](../../../concepts/forums/index.md) can make members choose a [prefix](../../../concepts/content/thread-prefixes.md), the label before a [thread's](../../../concepts/content/threads-and-posts.md) title, before they can post a thread. This helps when readers rely on prefixes to find things, such as "For sale" and "Wanted" in a marketplace forum. You can also choose a prefix that's already selected when a member starts a thread. All of this is in the forum's own settings, for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the prefixes](./create-a-thread-prefix.md).
- Include at least one prefix that fits any thread, such as "Other", and that all [user groups](../../../concepts/groups-and-permissions/user-groups.md) can use. A member who can't use any of the forum's prefixes isn't made to choose one.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**, then select the forum.
2. Under **Available prefixes**, select each prefix the forum should offer. If you clear one that threads in the forum already have, each of those threads loses it the next time someone who can change its title edits its title or first post.
3. If you want a prefix to be selected for members when they start a thread, choose it in **Default thread prefix**. Only the prefixes you selected in the previous step can be chosen. To make members think about their choice, leave this as **None**.
4. Select **Require users to select a prefix**.
5. Select **Save**.

Existing threads don't change. If a thread has no prefix, its author has to choose one the next time they edit its title or first post, if they can change the title.

Moderators have to choose a prefix when they start a thread, like everyone else. The setting's description says that it isn't enforced for moderators, but that applies only when they edit a thread, and only if they have the **Manage (move, merge, etc.) any thread** [permission](../../../concepts/groups-and-permissions/permissions.md) in the forum.

## Check that it worked

On the board, open the forum and start a thread. If you set a default prefix, it's already selected, next to the title box. Change it to **(No prefix)**, enter a title and a message, and try to post. XenForo shows "Please select a prefix." and doesn't post the thread.

## Undo the change

Edit the forum again, clear **Require users to select a prefix**, and select **Save**. Threads keep the prefixes they have. If you changed **Available prefixes** or **Default thread prefix**, set them back too.

## Related

- [Set forums for several prefixes](./make-prefixes-available-in-forums.md)
- [Create a forum](../nodes/create-a-forum.md): the rest of a forum's settings
- [Change the prefix on several threads](../../../moderating/threads/apply-a-prefix.md): add prefixes to older threads
- [Use thread prefixes](../../../using/forums/thread-prefixes.md): what members see
