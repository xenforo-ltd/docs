---
title: Suggestion forums
description: A forum type where each thread is a suggestion members vote on, with prefixes that mark suggestions as implemented or closed.
type: explanation
covers:
  - concept:XF:suggestion-forums
replaces:
  - /manual/forums/suggestions
  - /manual/forums/types/available/suggestions
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A suggestion forum is a [type of forum](./forum-types.md) where each [thread](../content/threads-and-posts.md) is an idea that members vote on. It shows you which ideas have the most support, and lets you mark the ones you've carried out or turned down. An administrator creates the forum and chooses which prefixes mark those outcomes.

## Votes on suggestions

Members vote on the suggestion itself, not on the replies, which are ordinary discussion. Voting needs the **Vote on threads/posts (when applicable)** [permission](../groups-and-permissions/permissions.md), and nobody can vote on their own suggestion. The score appears next to each suggestion in the thread list and next to its first post. [Content voting](../content/content-voting.md) explains how the score is worked out.

Members can vote suggestions down as well as up, unless you turn off **Allow suggestions to be downvoted** in the forum's settings.

Votes don't decide the order of the list by default. Like other forums, a suggestion forum starts with the latest message at the top. The **Popular** tab above the list sorts by votes. To make that the normal order, [set the forum's default sort order](../../running/forums-and-content/nodes/set-a-forums-default-sort-order.md) to **Votes**.

## Implemented and closed suggestions

A suggestion's status comes from its [prefix](../content/thread-prefixes.md), the label in front of its title. In the forum's settings, you choose which of its prefixes mean what:

- **Implemented prefixes** are for suggestions you've carried out, such as "Done".
- **Closed prefixes** are for suggestions you've decided against, such as "Not planned".

These two settings appear only if your board has thread prefixes, so [create the prefixes](../../running/forums-and-content/threads/create-a-thread-prefix.md) first and make them available in the forum.

A suggestion with any other prefix, or none, is open. Giving a suggestion an implemented or closed prefix ends voting on it, and the votes stay visible. For example, a suggestion with the "Done" prefix shows the message "This suggestion has been implemented. Votes are no longer accepted." A closed one says "This suggestion has been closed. Votes are no longer accepted." Members can still reply. If the prefix is removed, voting opens again.

Once you've chosen an implemented prefix, the forum also gets an **Implemented** tab. The **Filters** menu can filter by any status.

## Pausing or hiding votes

To stop voting on one suggestion without changing its prefix, a moderator can [edit the thread](../../moderating/threads/edit-a-thread.md). Setting **Allow suggestion voting** to **Paused** keeps the votes visible but accepts no more. **No** hides the voting controls, which suits an announcement or a thread of rules.

## Suggestions and other forum types

Unlike articles and questions, suggestions can't be allowed in a [discussion forum](./discussion-forums.md). Moving a suggestion to a forum of another type changes its [thread type](./thread-types.md#what-a-change-of-type-deletes), and its votes are deleted. This can't be undone.

## Related

- [Make and follow suggestions](../../using/forums/suggestion-forums.md)
- [Convert reactions to votes](../../running/forums-and-content/nodes/convert-reactions-to-votes.md): for a forum where members showed support with reactions
- [Change the prefix on several threads](../../moderating/threads/apply-a-prefix.md)
