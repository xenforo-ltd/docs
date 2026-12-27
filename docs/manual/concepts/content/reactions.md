---
title: Reactions and reaction score
description: How reactions work, how each reaction's score adds up to a member's reaction score, and where the score is used.
type: explanation
covers:
  - concept:XF:reactions-and-reaction-score
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A reaction is a one-click response to something another member wrote, such as **Like** or **Haha**. Each reaction is worth a number of points, and the points a member receives add up to their reaction score. Administrators choose which reactions exist and what they're worth, and XenForo can use the score to award [trophies](../members/trophies.md) and set [user titles](../members/user-titles.md).

## How reactions work

Members can react to [posts](./threads-and-posts.md), profile posts and their comments, and messages in direct messages. With the official add-ons, they can also react to media items, albums, media comments and resource updates.

- A member can give one reaction to each piece of content. Choosing a different one replaces it, and choosing the same one again removes it.
- Members can't react to their own content, and guests can't react at all.
- The author gets an alert, unless they've turned those alerts off.
- Reactions aren't anonymous. The names of members who reacted are listed below the content.

Reacting needs a [permission](../groups-and-permissions/permissions.md): **React to posts**, **React to profile posts** or **React to messages** (for direct messages). Registered members have all three by default, and you can set **React to posts** differently in each forum.

## What each reaction is worth

A new board has six reactions:

| Reaction | Type | Score |
| --- | --- | --- |
| Like | Positive | +1 |
| Love | Positive | +1 |
| Haha | Positive | +1 |
| Wow | Neutral | 0 |
| Sad | Neutral | 0 |
| Angry | Neutral | 0 |

You can change these scores, and [add reactions of your own](../../running/forums-and-content/posting/create-a-reaction.md), under **Content > Reactions > Reactions**. A score can be positive, neutral, negative or a custom number, such as +5.

Think carefully before giving a reaction a negative score. A member who reacts with **Angry** to bad news is often angry at the news, not at the person who posted it. Negative scores also let a group of members push down the score of someone they dislike.

## How the score adds up

A member's reaction score is the total worth of the reactions their content has received. If a post gets 3 **Like**, 1 **Love** and 2 **Sad** reactions, its author gains 3 + 1 + 0 = 4.

Reaction score isn't the same as trophy points, which members earn from trophies.

Some reactions don't count toward the member's score:

- Reactions to direct messages never count.
- Reactions to a post or other content stop counting while it's deleted or awaiting approval. They count again if it's restored or approved.

A score isn't fixed. These changes in the admin control panel affect it:

- **Changing what a reaction is worth** recalculates every member's score, including for reactions already given.
- **Deleting a reaction** removes it from all content and takes its points away. You can't get the reactions back.
- **Turning a reaction off** hides it and stops members choosing it. Members keep the points it already gave them.

**Like** is the default reaction, so it can't be deleted or turned off.

## Where the score is used

Members see their own score in their account menu, and anyone who can view a member's profile sees it there. To show it beside posts too, select **Reaction score** in the **Message user info elements** [style property](../styles-and-languages/style-properties.md).

XenForo also uses the score to make decisions:

- **Trophies and [user group promotions](../groups-and-permissions/user-group-promotions.md)** can require a minimum score, or a minimum ratio of score to messages. Five of the trophies on a new board are awarded for reaction score.
- **User titles** can go up with reaction score instead of trophy points.
- **The [spam cleaner](../../running/spam-and-safety/spam/index.md)**, the tool that removes a spammer's content, can't be used on a member whose score is above a limit, 5 by default. See [Configure the spam cleaner](../../running/spam-and-safety/spam/configure-the-spam-cleaner.md).
- **The members page** has a **Highest reaction score** list.

Each post has a score of its own as well, from the reactions to that post. A thread list can be [sorted](../../using/forums/sort-and-filter-threads.md) by the score of each thread's first post, with **First message reaction score**. The scores of posts also help decide what counts as [trending content](../../using/finding-content/trending-content.md).

Reactions are separate from [votes](./content-voting.md), which rank answers and suggestions and never change a reaction score.

## Related

- [React to content](../../using/posting/react-to-content.md): how members give, change and remove a reaction
- [Review reactions you have received](../../using/posting/reactions-received.md)
- [Remove a member's reactions](../../running/members/users/remove-a-members-reactions.md)
- [Forum permissions](../../reference/permissions/forum.md)
