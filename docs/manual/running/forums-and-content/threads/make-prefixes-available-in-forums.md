---
title: Add prefixes to several forums
description: Use quick set to choose the forums several prefixes (or prompts) can be used in.
type: how-to
covers:
  - acp-task:XF:apply-prefixes-to-forums
replaces: []
verified: ""
sidebar_position: 4
---

Quick set changes the settings of several [thread prefixes](../../../concepts/content/thread-prefixes.md), the labels before thread titles, in one go. Use it when a set of prefixes should be offered in the same forums, such as "For sale", "Wanted" and "Sold" in all your marketplace forums. It's for an administrator with the **Manage threads and posts** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

To add prefixes to one forum and leave the others alone, select them in [that forum's settings](./require-a-prefix.md) instead.

## Before you start

- [Create the prefixes](./create-a-thread-prefix.md).
- If the prefixes are already used in some forums, write down which. Quick set replaces each prefix's list of forums with the one you choose, and XenForo doesn't keep the old list.

## Steps

1. In the admin control panel, go to **Forums > Thread properties > Thread prefixes**.

2. Select the checkbox next to each prefix you want to change. The checkbox next to a group's name selects the whole group.

3. Select **Quick set** below the list.

4. In **Copy settings from**, choose a prefix that already has the forums you want, or most of them, so you start from its settings. Otherwise, leave it as **(None)**. Select **Proceed...**.

5. Under **Applicable forums**, select **Apply forum options**, then select every forum that should offer these prefixes, including any that already do. To select more than one, hold Ctrl (Command on a Mac) while you select, or select **Select all**.

   :::warning
   A forum you leave out stops offering these prefixes. Threads there that have one lose it the next time someone edits their title or first post.
   :::

6. Leave the other options that start with "Apply" clear, unless you also want these prefixes to share the same display styling, prefix group or user groups. Settings you don't apply stay as they are.

7. Select **Save**.

## Check that it worked

On the board, open one of the forums and start a thread. Select the prefix menu next to the title box, which reads **(No prefix)** unless the forum has a default prefix. The prefixes are in the list. A prefix limited to certain user groups appears only to members of those groups.

## Use quick set for thread prompts

[Thread prompts](./create-a-thread-prompt.md), the text shown in an empty title box, have the same tool. Go to **Forums > Thread properties > Thread prompts** and follow the same steps. You need the **Manage nodes** admin permission, and the only other setting you can apply is the prompt group.

## Undo the change

Use quick set again with the forums you had before. If the prefixes had different forums from each other, edit each one from the **Thread prefixes** list and set its **Applicable forums**.

## Related

- [Require a prefix in a forum](./require-a-prefix.md)
- [Change the prefix on several threads](../../../moderating/threads/apply-a-prefix.md): label threads that already exist
