---
title: Edit the user title ladder
description: Set the titles members get under their name as their trophy points, messages or reaction score grow.
type: how-to
covers:
  - acp-task:XF:edit-the-user-title-ladder
  - acp-navigation:XF:userTitleLadder
  - route:XF:admin:user-title-ladder
replaces:
  - /manual/users/gamification/user-title-ladder
  - /manual/users/user-title-ladder
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

The user title ladder is the list of titles, such as "New member" and "Active member", that members move up as they take part in your board. XenForo shows the title under a member's name, unless they have [a custom title or a user group title](../../../concepts/members/user-titles.md) instead. Edit the ladder to use your own wording, or to change what members need to reach each title.

## Before you start

- Make a note of the titles and values you have now. XenForo doesn't keep a copy of the old ladder.
- You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md). To change what the ladder counts, you also need **Manage options**.

## Steps

The ladder can count [trophy points](../../../concepts/members/trophies.md), messages or [reaction score](../../../concepts/content/reactions.md). A new board uses trophy points.

1. In the admin control panel, go to **Users > User customization > User title ladder**.
2. To count something else, choose it in **User title ladder field**, below the list of titles, then select **Save**. Do this before you edit the titles, because the two parts of the page save separately.
3. To change a title, edit its **Title** or its **Minimum value**: the lowest number of points or messages, or the lowest score, that a member needs to have it.
4. To add a title, fill in the **New** row at the end of the list. You can add one at a time.
5. To remove a title, select its **Delete** checkbox.
6. Select **Update user titles**.

Give each title a different minimum value. If two have the same one, XenForo keeps only the one lower down the list.

Keep one title with a minimum value of 0, so that members who have only joined get a title too. If you changed what the ladder counts, check every value. For example, 45 is a lot of trophy points for a small board, but not many messages.

## Check that it worked

The list shows your titles in order of minimum value. On the board, open the profile of a member who has no custom title or user group title. Under their name is the highest title they've reached. The change applies to every member straight away.

## Undo the change

Enter the old titles and values again from your note, then select **Update user titles**. If you changed **User title ladder field**, set it back and select **Save**. The titles on a new board are listed in [User titles](../../../concepts/members/user-titles.md).

## Related

- [Create a trophy](./create-a-trophy.md): give members more ways to earn points
- [Style a user group's names and banners](../groups-and-permissions/style-a-user-group.md): give everyone in a user group the same title
- [Edit a member](../users/edit-a-member.md): give one member a custom title
- [User options](../../../reference/options/user.md): the **User title ladder field** option
