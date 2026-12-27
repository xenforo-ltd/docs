---
title: Content voting
description: How members vote content up or down in question and suggestion forums, and how it differs from reactions.
type: explanation
covers:
  - concept:XF:content-voting
replaces:
  - /manual/content/attributes/content-voting
  - /manual/content/content-voting
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

Content voting lets members push useful content up and poor content down. Members vote on the answers in a [question](../forums/question-forums.md) [thread](./threads-and-posts.md), and on the suggestions in a [suggestion forum](../forums/suggestion-forums.md). The result is a score that helps readers find the best answer, and shows you which ideas have the most support. Administrators decide where voting is available and who can vote.

Content voting isn't the same as a poll, where members choose between answers that the thread's author wrote. For that, see [Add a poll](../../using/posting/add-a-poll.md).

## How the vote score works

Votable content has an up arrow and a down arrow, with the vote score between them. The score is the number of upvotes minus the number of downvotes: 10 upvotes and 2 downvotes give a score of 8. It can go below zero.

Each member has one vote on each answer or suggestion. Selecting the arrow they already chose takes the vote back. Selecting the opposite arrow also only takes it back, so a member who wants to switch selects the new arrow a second time.

Members can't vote on their own content, and guests can't vote. XenForo shows the score, but not who voted.

## Where members can vote

**Questions.** Members vote on the replies, not on the question itself. Readers can then sort the replies by votes as well as by date. A high score doesn't make a reply the solution: someone has to [mark the solution](../../using/forums/mark-a-solution.md) separately. Voting works in [question forums](../forums/question-forums.md), and in question threads in a [discussion forum](../forums/discussion-forums.md) that allows them.

**Suggestions.** Members vote on the suggestion as a whole, not on the replies. The score appears in the forum's thread list, and the **Popular** tab puts the highest scores first.

**Resource reviews.** With XenForo Resource Manager, members can [vote on reviews of resources](../../official-add-ons/resource-manager/using/vote-on-reviews.md) to show which ones are helpful.

## Who can vote, and when

Voting in forums needs the **Vote on threads/posts (when applicable)** [permission](../groups-and-permissions/permissions.md), which registered members have by default. You can set it for the whole board or for one forum.

Settings in each forum control the voting itself. You edit a forum's settings under **Forums > Nodes**. All of these are on by default:

| Forum type | Setting | What it does when turned off |
| --- | --- | --- |
| Question | **Support answer voting** | Removes voting on answers |
| Question | **Allow answers given to votable questions to be downvoted** | Leaves only upvotes |
| Discussion, with question threads allowed | **Allow answer voting in question threads** | Removes voting on answers |
| Discussion, with question threads allowed | **Allow answers given to votable questions to be downvoted** | Leaves only upvotes |
| Suggestion | **Allow suggestions to be downvoted** | Leaves only upvotes |

Voting on a suggestion stops, and its score stays visible, once it has a [prefix](./thread-prefixes.md) that marks it as implemented or closed. A moderator can also pause voting, or turn it off, for a single question or suggestion by [editing the thread](../../moderating/threads/edit-a-thread.md).

:::warning
Changing a question or suggestion to another [thread type](../forums/thread-types.md), including by moving it to a forum that doesn't allow its type, deletes its votes. Changing it back doesn't restore them.
:::

## How votes differ from reactions

A [reaction](./reactions.md) is a personal response to what someone wrote. A vote is a judgment on how good an answer or idea is. Questions, answers and suggestions can have both.

| | Reactions | Votes |
| --- | --- | --- |
| Used on | Posts, profile posts, direct messages and more | Answers, suggestions and resource reviews |
| Choices | Any reaction the board has set up | Up or down |
| Names of the members shown | Yes | No |
| Alert to the author | Yes | No |
| Adds to the author's reaction score | Yes, except in direct messages | No |

If a forum used reactions as votes before you made it a suggestion forum, you can [convert the reactions to votes](../../running/forums-and-content/nodes/convert-reactions-to-votes.md).

## Related

- [Vote on answers and suggestions](../../using/forums/vote-on-content.md): how members vote
- [Ask and answer questions](../../using/forums/question-forums.md)
- [Make and follow suggestions](../../using/forums/suggestion-forums.md)
- [Forum permissions](../../reference/permissions/forum.md)
