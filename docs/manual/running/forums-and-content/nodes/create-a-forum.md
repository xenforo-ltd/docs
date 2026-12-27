---
title: Create a forum
description: Add a forum node, choose its forum type, and set its options such as moderation, prefixes and default sort order.
type: how-to
covers:
  - acp-task:XF:create-a-forum
  - acp-navigation:XF:forums
  - route:XF:admin:forums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

A forum is where members post [threads](../../../concepts/content/threads-and-posts.md) on a subject you choose. It's one type of [node](../../../concepts/forums/index.md), the entries that make up the forum list. Creating one is a task for an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Choose a [forum type](../../../concepts/forums/forum-types.md). It decides what members post and how threads are listed. If you're not sure, use **General discussion**.
- If the forum should sit under a heading that doesn't exist yet, [create a category](./create-a-category.md) first.
- If only some people should see the forum, plan for that now. As soon as you save it, a forum is visible to everyone who can see the node it's inside, or, at the top level, to everyone who can view nodes on your board. To keep it off the forum list until you've [made it private](../../members/groups-and-permissions/make-a-forum-private.md), clear **Display in the node list** when you create it, and select it again afterward.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Forums > Nodes**. The **Forums** section of the menu holds the settings for forums and threads.
2. Select **Add node**.
3. Under **Node type**, select **Forum**.
4. Under **Forum type**, select a type, then select **Proceed...**.
5. Enter a **Title** of up to 50 characters and, if you want, a **Description** of what belongs there.
6. In **Parent node**, select the category or other node the forum goes in.
7. Set **Display order**. Among nodes with the same parent, [lower numbers come first](../../../concepts/board/display-order.md).
8. Check the settings below **Forum type**, which depend on the type. In a general discussion forum, members can post only ordinary discussions until you select **Articles**, **Polls** or **Questions** under **Allowed thread types**.
9. Change any of the [optional settings](#optional-settings), then select **Save**.

You return to the list of nodes, with the forum in it.

### Optional settings

You can set these now or [edit the forum](./edit-a-node.md) later. Select **Advanced options** on the form to show those in the second list.

On the main part of the form:

- **Available fields**: the [custom thread fields](../threads/add-a-custom-thread-field.md) members fill in.
- **Available prefixes** and **Default thread prefix**: the [prefixes](../../../concepts/content/thread-prefixes.md), labels that members can put before a thread title. You can also [require a prefix](../threads/require-a-prefix.md).

Under **Advanced options**:

- **Allow new messages to be posted in this forum**: clear it to close the forum. People can still read it, but nobody can start threads or reply, and members can't edit or delete their own messages. Moderators can still manage what's there.
- **Moderate new threads posted in this forum** and **Moderate replies posted in this forum**: hold posts until a [moderator](../../../moderating/concepts/moderators.md) [approves them](./require-approval-in-a-forum.md).
- **Count messages posted in this forum toward user total**: clear it for an off-topic forum, for example, so posts there don't raise a member's message count.
- **Automatically feature threads**: [feature every new thread](./feature-new-threads-automatically.md).
- **Include threads from this forum when users click "New posts"**: clear it to leave the forum out of that list.
- **Allow search engine indexing**: [choose which threads search engines can list](../../communication-and-seo/search-engines/control-search-engine-indexing-for-a-forum.md).
- **Minimum required tags**: how many [tags](../../../using/posting/tag-a-thread.md) a new thread needs.
- **Forum watch notification limit**: the most that members who [watch the forum](../../../using/notifications/watch-a-forum.md) can be notified about: every new message, new threads only, or nothing.
- **Default sort order** and **Thread list date limit**: [how threads are listed](./set-a-forums-default-sort-order.md).
- **Override user style choice**: show the forum in one [style](../../../concepts/styles-and-languages/styles.md). See [Use a different style in one node](./use-a-different-style-in-a-node.md).
- **Available prompts**: the hint in the title box of a new thread. It appears once you've [created a prompt](../threads/create-a-thread-prompt.md).

## Check that it worked

Open the forum list on your board and select the forum. In the default style, a forum two or more levels down is in a **Sub-forums** menu on its parent's row. The new forum has no threads yet. If your permissions let you post there, a button such as **Post thread** is at the top.

## Undo the change

[Delete the forum](./delete-a-node.md). Do this only while it's empty, because deleting a forum also deletes its threads.

## Related

- [Set up forums and categories](./index.md): everything else you can do with a forum
- [Limit who can post in a forum](../../members/groups-and-permissions/let-only-some-groups-post.md)
- [Add a forum moderator](../../members/staff/add-a-forum-moderator.md)
- [Change a forum's type](./change-a-forums-type.md)
