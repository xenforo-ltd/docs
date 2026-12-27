---
title: User titles
description: "Where the title under a member's name comes from: a custom title, a user group title, or the user title ladder."
type: explanation
covers:
  - concept:XF:user-title-ladder
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

A user title is the short text under a member's name, such as "Active member" or "Moderator". It appears beside their [posts](../content/threads-and-posts.md), on their profile and in other places that introduce a member. Each member has one title at a time. Administrators decide where titles come from, and members who have permission can write their own.

## Where a title comes from

XenForo uses the first of these that gives the member a title:

1. **A custom title**, written for that one member.
2. **A user group title**, set on the member's [user group](../groups-and-permissions/user-groups.md) with the highest **Display styling priority**.
3. **The user title ladder**, a list of titles that members climb as they take part.

If none of them does, no title is shown.

## Custom titles

A custom title can be up to 50 characters long. Members with the **Edit custom title** [permission](../groups-and-permissions/permissions.md) can set their own in their [account details](../../using/profiles/edit-your-account-details.md). On a new board, only the Administrative and Moderating user groups have that permission. An administrator can also set a title for someone when they [edit the member](../../running/members/users/edit-a-member.md).

Members can't use [censored words](../../running/forums-and-content/posting/censor-words.md) in a title, or the words in the **Disallowed custom titles** option, which starts with "admin" and "moderator". That option doesn't apply to moderators and administrators. It's in [User options](../../reference/options/user.md), at **Setup > Options > User options**. It's an advanced option, so you may need to select **Enable advanced mode.** on that page to see it.

## User group titles

A user group has a **User title override** setting on its edit page, under **Groups & permissions > User groups** in the admin control panel. With **Use the following user title** selected, the group gives its members a fixed title. On a new board, the Administrative group's title is "Administrator" and the Moderating group's is "Moderator".

A member can belong to several groups, but XenForo looks only at the one with the highest **Display styling priority**. If that group is set to **Use the default user title ladder**, the member's title comes from the ladder, even when another of their groups has a title. So if a group's title isn't showing, compare its priority with the member's other groups. **Display styling priority** is on the same edit page: see [Style a user group's names and banners](../../running/members/groups-and-permissions/style-a-user-group.md).

## The user title ladder

Each step on the ladder is a title and the minimum value a member needs to reach it. A member gets the title of the highest step they've reached. A new board has these steps:

| Title | Minimum value |
| --- | --- |
| New member | 0 |
| Member | 5 |
| Active member | 25 |
| Well-known member | 45 |

The value is the member's [trophy](./trophies.md) points, unless you change the **User title ladder field** option, in **Setup > Options > User options**. It has three choices:

- **Trophy points**: the total from the trophies they've earned. This isn't available if trophies are turned off.
- **Messages**: how many messages they've posted.
- **Reaction score**: the total value of the [reactions](../content/reactions.md) to their content.

For example, with the steps above, a member with 30 trophy points is an "Active member". If you switch to **Messages** without changing the steps, a member with 45 messages is already at the top, so change the minimum values at the same time.

A member who hasn't reached the lowest step gets no title from the ladder. A reaction score can fall below 0, so on a ladder that uses it, even a step at 0 doesn't cover everyone.

XenForo works out the title each time it shows it. When you [edit the ladder](../../running/members/profiles-and-trophies/edit-the-user-title-ladder.md), every member's title follows the new steps right away.

## Titles and user banners

A user banner is a colored label, such as "Staff member", that also appears under a member's name on their posts. It's separate from the title, and a member can have both. If you turn on **Hide standard user title** in the **User banners** option, also in **User options**, posts leave out the title of anyone who has a banner, unless it's a custom title.

## Related

- [Edit the user title ladder](../../running/members/profiles-and-trophies/edit-the-user-title-ladder.md)
- [Style a user group's names and banners](../../running/members/groups-and-permissions/style-a-user-group.md): set a title for a whole group
- [Edit your account details](../../using/profiles/edit-your-account-details.md): set your own custom title
- [Batch update members](../../running/members/users/batch-update-members.md): set a custom title for many members
- [Trophies and trophy points](./trophies.md)
