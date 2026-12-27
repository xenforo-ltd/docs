---
title: Edit or delete a member's poll
description: Correct, reset or remove the poll on another member's thread.
type: how-to
covers:
  - mod-action:XF:moderate-polls
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

[Moderators](../concepts/moderators.md) can change the [poll](../../using/posting/add-a-poll.md) on any [thread](../../concepts/content/threads-and-posts.md), including after people have voted. You might correct a misleading choice, clear the votes to start again, or remove a poll that breaks the rules. The members who started and voted in the poll aren't told. You need the **Manage (move, merge, etc.) any thread** [permission](../../concepts/groups-and-permissions/permissions.md) in the thread's [forum](../../concepts/forums/index.md).

## Before you start

- You can't get deleted votes back. If you might need them, ask an administrator to [back up the board](../../installing/back-up-and-move/back-up.md) first. Moderators can't make backups.
- If the thread is locked, you need **Lock / unlock threads** as well.

## Steps

### Edit the poll

1. Open the thread and select **Edit** at the top right of the poll.

2. Change the **Question**, the **Possible responses** or the settings below them. [Edit or delete your poll](../../using/posting/edit-your-poll.md) explains each one, and how to change the closing date.

   A choice you reword keeps its votes, so don't change what it means.

   :::danger
   If you clear a choice's box, saving deletes that choice and every vote for it. This can't be undone.
   :::

3. Select **Save**.

Unlike the member who started the poll, you can still change the question and choices after someone votes. Some limits apply to you too. You can't lower **Maximum selectable responses**, and you can turn **Display votes publicly** off but not on. Resetting the votes removes these limits.

### Reset the votes or delete the poll

1. Open the thread and select **Edit** at the top right of the poll.

2. Under **Delete poll**, choose one:

   - **Reset all votes** keeps the question and choices, and lets everyone vote again. It's there only if someone has voted.
   - **Delete entire poll** removes the poll and its votes. The thread and its posts stay, as an ordinary [discussion](../../concepts/forums/thread-types.md).

   :::danger
   Both choices permanently delete every vote. This can't be undone.
   :::

3. Select the **Delete** button below the choices. It carries out **Reset all votes** too.

## Check that it worked

The thread shows the changed poll, the poll with no votes, or no poll.

## Undo the change

Edit the poll again to put back a question, choice or option, within the limits above. Deleted votes can't be restored. If you deleted the poll, you can [add another](../../using/posting/add-a-poll.md) to the thread, but it starts with no votes.

## Related

- [Change a thread's type](./change-thread-type.md): this also deletes a poll
- [View a thread's moderator actions](./moderator-log.md): see who changed a poll
