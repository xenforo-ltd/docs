---
title: Trophies and trophy points
description: How members earn trophies automatically, how trophy points add up, and how they feed the user title ladder.
type: explanation
covers:
  - concept:XF:trophies
replaces:
  - /manual/users/gamification/user-trophies
  - /manual/users/user-trophies
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A trophy is an award that XenForo gives a member automatically when they meet its conditions, such as posting 100 messages. Each trophy is worth a number of trophy points, and the points can move members up the [user title ladder](./user-titles.md), the list of titles shown under their names. Administrators decide which trophies exist and what they're worth.

## What a trophy is made of

A trophy has a title, an optional description, a number of points and its conditions. The conditions are [user criteria](../board/criteria.md), the same rules XenForo uses elsewhere to pick out members: the number of messages they've posted, their [reaction score](../content/reactions.md), how long they've been registered, and many more. A member must meet every condition you set.

A new board has nine trophies: four for posting messages (1, 30, 100 and 1,000) and five for reaction score (1, 25, 100, 250 and 500). You can change or delete them, or [create your own](../../running/members/profiles-and-trophies/create-a-trophy.md).

## When members get trophies

XenForo checks whether a member has earned a trophy:

- when they register
- when they come back to the board after a break
- once an hour, for members who have been active in the last two hours

A trophy can therefore arrive up to about an hour after a member qualifies. The hourly check is a [cron entry](../system/cron-entries.md) called **Update user trophies**. It leaves out [banned](../../running/spam-and-safety/bans-and-warnings/index.md) members and accounts that aren't [fully valid](./user-states.md), such as those waiting for email confirmation.

If you add a trophy that existing members already qualify for, each of them gets it at their next check. To check everyone at once, use **Rebuild trophies** when you [rebuild caches](../../running/system/logs-and-maintenance/rebuild-caches.md).

The member gets an [alert](../../using/notifications/read-your-alerts.md) for each new trophy, unless they've turned those alerts off. There's no control for giving someone a trophy by hand.

## When members lose trophies

A trophy is kept for good. Members keep it if they stop meeting its conditions, for example because their posts were deleted, and if you change the conditions.

Deleting the trophy is what takes it away: everyone who had it loses it, along with its points. If you change how many points a trophy is worth, XenForo adjusts the total of every member who has it.

## What trophy points do

Trophy points are the total for all the trophies a member has. They're used in three places:

- **User titles.** On a new board, the user title ladder uses trophy points, so earning trophies changes a member's title. For example, 5 points make someone a "Member". You can base the ladder on messages or reaction score instead.
- **Profiles and rankings.** The total appears on the member's profile as **Points**, and the members page ranks members under **Most points**.
- **Other user criteria.** The condition **User has at least X trophy points** works wherever user criteria do. For example, a [user group promotion](../groups-and-permissions/user-group-promotions.md) can add members to a group once they have enough points.

Points can't be spent, and they aren't the same as reaction score, which comes straight from other members' reactions.

## Boards that don't use trophies

To turn trophies off, clear the **Enable trophies** option, in **Setup > Options > [User options](../../reference/options/user.md)**. The option is also below the list of trophies. XenForo then stops awarding trophies and hides them and the points from members. The **User title ladder field** option doesn't change when you clear the box, so also set it to **Messages** or **Reaction score**, and check that the ladder's minimum values make sense for that count. Otherwise titles keep following the points members already have, which no longer grow.

Trophies that members already earned aren't deleted, and they appear again if you turn the option back on.

## Related

- [Create a trophy](../../running/members/profiles-and-trophies/create-a-trophy.md)
- [Reaction score, trophies and points](../../using/profiles/reaction-score-trophies-and-points.md): what members see
- [User titles](./user-titles.md)
- [Create a member statistic](../../running/members/profiles-and-trophies/create-a-member-statistic.md): the rankings on the members page
