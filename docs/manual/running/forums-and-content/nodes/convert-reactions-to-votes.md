---
title: Convert reactions to votes
description: Count the reactions members gave to suggestions before you had voting as upvotes and downvotes.
type: how-to
covers:
  - acp-task:XF:convert-suggestion-reactions-to-votes
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 14
---

In a [suggestion forum](../../../concepts/forums/suggestion-forums.md), members vote on ideas. If members showed their support with [reactions](../../../concepts/content/reactions.md) such as **Like** before the forum became a suggestion forum, you can turn those reactions into [votes](../../../concepts/content/content-voting.md) so the support isn't lost. You need to be an administrator with the **Manage nodes** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

XenForo looks only at reactions to the first post of each suggestion, and uses the score each reaction has now:

| Reaction score | Becomes |
| --- | --- |
| Positive, such as **Like** | An upvote |
| Negative | A downvote, or nothing if the forum doesn't allow downvotes |
| Zero, such as **Sad** | Nothing |

The reactions stay on the posts. A member who has already voted on a suggestion keeps that vote.

## Before you start

- If the forum isn't a suggestion forum yet, [change its type](./change-a-forums-type.md) first.
- Check the score of each reaction your members use, under **Content > Reactions > Reactions**. This needs the **Manage reactions** admin permission. On a new board, **Like**, **Love** and **Haha** are positive, and the rest are zero.

## Steps

1. In the admin control panel, go to **Forums > Nodes**, then select the suggestion forum.

2. Decide whether suggestions can be voted down, and select or clear **Allow suggestions to be downvoted** to match. If you change it, select **Save**, then open the forum again.

3. Select **Convert reactions to votes**, below the forum's other suggestion settings.

   :::danger
   You can't remove the new votes as a group. Each one counts as that member's own vote, and only the member can take it back.
   :::

4. Select **Confirm**. If there are many suggestions, XenForo shows its progress. Keep the page open until it finishes.

You can run the conversion again later to pick up newer reactions. Nobody's vote is counted twice.

## Check that it worked

Open the forum on the board and select the **Popular** tab. Suggestions whose first post had positive reactions now have a vote score.

## Undo the change

There's no way to undo only the conversion. [Changing the forum to another type](./change-a-forums-type.md) deletes the votes on its suggestions, but that includes the votes members cast themselves.

## Related

- [Make and follow suggestions](../../../using/forums/suggestion-forums.md): what members do in a suggestion forum
- [Set a forum's default thread sort order](./set-a-forums-default-sort-order.md): put the suggestions with the most votes first
