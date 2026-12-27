---
title: Question forums
description: A forum type where each thread is a question, replies can be voted on and one can be marked as the solution.
type: explanation
covers:
  - concept:XF:question-forums
replaces:
  - /manual/forums/questions
  - /manual/forums/types/available/questions
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A question forum is a [type of forum](./forum-types.md) where each [thread](../content/threads-and-posts.md) asks a question and the replies are answers. Members can vote on the answers, and one answer can be marked as the solution. It suits support and advice, because later readers can go straight to what worked. An administrator creates the forum and decides whether answers can be voted on.

## The solution

A question is unsolved until one reply is marked as its solution. The solution then appears under the question at the top of every page, as well as in its normal place among the replies. A long one is shortened there, with a link to the full post. The thread also gets a **Solved** icon in the thread list. A question has one solution at a time, and it can be changed or removed.

Two [permissions](../groups-and-permissions/permissions.md) decide who can mark it:

- **Mark post as solution to own question thread (when applicable)**, for the member who asked
- **Mark post as solution to any question thread (when applicable)**, usually for moderators

XenForo counts the solutions each member has provided and shows the total on their profile as **Solutions**. You can also use the count in [criteria](../board/criteria.md), for example to award a [trophy](../members/trophies.md).

## Votes on answers

Members can vote an answer up or down if they have the **Vote on threads/posts (when applicable)** permission. Nobody can vote on their own answer. [Content voting](../content/content-voting.md) explains how the score is worked out.

Votes don't choose the solution or change the order of the answers. Answers are shown oldest first. If voting is on, a reader can select **Sort by votes** to see the highest scores first.

Two settings on the forum control voting, and both are on by default. **Support answer voting** turns it on or off. The setting under it, **Allow answers given to votable questions to be downvoted**, can limit members to voting answers up.

## Finding questions

Tabs above the thread list help members find questions to answer:

- **Latest updates**, **Popular** (most replies) and **Newest** sort the list.
- **Unanswered** shows questions with no replies, and **Unsolved** shows those with no solution.
- **Your questions** and **Your answers** appear for members who are logged in.

## Threads that aren't questions

Every thread in a question forum is a question, including announcements and rules. For those, a moderator can [edit the thread](../../moderating/threads/edit-a-thread.md) and set **Allow question actions** to **No**, which hides the voting and solution controls. Setting it to **Paused** keeps the existing votes and solution visible, but stops any more changes to them.

You can also allow questions in a [discussion forum](./discussion-forums.md), next to other threads. Solutions and votes work there too, but the tabs don't appear.

## Related

- [Ask and answer questions](../../using/forums/question-forums.md)
- [Mark an answer as the solution](../../using/forums/mark-a-solution.md)
- [Create a forum](../../running/forums-and-content/nodes/create-a-forum.md)
