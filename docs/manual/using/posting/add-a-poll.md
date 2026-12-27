---
title: Add a poll
description: Ask a question with a list of choices, in a new thread or one you have already started, and decide how voting works.
type: how-to
covers:
  - feature:XF:create-poll
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 9
---

A poll is a question with a list of choices that members vote on. It appears at the top of a [thread](../../concepts/content/threads-and-posts.md), above the posts. You can start a thread with a poll, or add one to a thread you've already started. A thread can have only one poll. Members can start a thread with a poll in a forum that allows polls, if they have the **Post new thread** [permission](../../concepts/groups-and-permissions/permissions.md) there.

## Before you start

- The forum must be a [discussion forum](../../concepts/forums/discussion-forums.md) that allows polls. An administrator chooses this for each forum, under **Allowed thread types** when they [edit the forum](../../running/forums-and-content/nodes/edit-a-node.md). A forum that an administrator creates doesn't allow polls until they select **Polls** there.
- To add a poll to an existing thread, it must be an ordinary discussion that you started, and it can't be locked (closed to replies) unless you can lock and unlock it. You also need the **Edit own post** permission. If your board limits how long you can edit your posts, the same limit applies here, counted from when you started the thread.

## Steps

### Start a thread with a poll

1. Go to the forum and select **Post thread**.
2. Enter a title.
3. Below the title, select **Poll**. If it isn't there, the forum doesn't allow polls.
4. Write your message. A poll thread needs one, like any other thread.
5. Below the message, fill in the [poll settings](#poll-settings).
6. Select **Post thread**.

### Add a poll to an existing thread

1. Open the thread.
2. Select **•••** (three dots) at the top right, above the first post, then **Create poll**.
3. Fill in the [poll settings](#poll-settings).
4. Select **Save**.

### Poll settings

Some settings can't be changed once people have voted, so check them before you post. [Edit or delete your poll](./edit-your-poll.md) lists which.

| Setting | What it does |
| --- | --- |
| **Question** | What you're asking, in up to 100 characters. |
| **Possible responses** | The choices, one in each box, in up to 100 characters each. Another box appears as you fill them in. You need at least 2, and by default can have up to 10. |
| **Maximum selectable responses** | How many choices each person can pick: **Single choice**, **Unlimited**, or a number you enter. |
| **Allow voters to change their votes** | Lets voters change their choice. On unless you clear it. |
| **Display votes publicly** | Shows who voted for each choice. Off unless you select it. The poll tells people this before they vote. |
| **Allow the results to be viewed without voting** | On unless you clear it. If you clear it, people see the results only after they vote or the poll closes. |
| **Close this poll after:** | Ends voting after the number of hours, days, weeks or months you enter. Unless you select it, the poll stays open. |

## Check that it worked

The poll appears above the first post, with your question as its heading.

## Undo the change

You can [delete the poll](./edit-your-poll.md) and keep the thread, as long as nobody has voted. After that, only a [moderator](../../moderating/concepts/moderators.md) can [delete it](../../moderating/threads/edit-a-members-poll.md).

## Related

- [Vote in a poll](./vote-in-a-poll.md)
- [Start a new thread](./start-a-thread.md)
- [Thread types](../../concepts/forums/thread-types.md): how a poll thread differs from the others
