---
title: Style a user group's names and banners
description: Show a banner under group members' names, style their usernames with CSS, and set which group's style wins with display styling priority.
type: how-to
covers:
  - acp-task:XF:style-a-user-group
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

You can make the members of a [user group](../../../concepts/groups-and-permissions/user-groups.md), a named set of members, easy to recognize. A group can give its members a banner (a small label under their name), a title, and a styled username, such as one in a different color. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create the user group](./create-a-user-group.md) if you don't have it yet.
- To style usernames, you need to know a little CSS, the language that sets how web pages look. The title and banner don't need it.
- To design your own banner with a CSS class, you also need the **Manage styles, style properties, and templates** admin permission.

## Steps

1. In the [admin control panel](../../system/admin-control-panel/index.md), go to **Groups & permissions > User groups**, then select the group.

2. In **Display styling priority**, enter a higher number than the other groups its members are in. A member's title and username style come from only one of their groups: the one with the highest number. Note the old number, in case you want to put it back. On a new board, **Registered** has 0, **Moderating** has 900 and **Administrative** has 1000.

3. To give members a [title](../../../concepts/members/user-titles.md), select **Use the following user title** under **User title override** and enter it, such as "Supporter". Otherwise, leave **Use the default user title ladder** selected. A custom title set for one member shows instead of either.

4. In **Username CSS**, enter CSS rules without a selector (the part that says what to style), for example:

   ```css
   color: #c2410c;
   font-weight: bold;
   ```

   If your board has light and dark [style variations](../../../concepts/styles-and-languages/style-variations.md), choose a color that's readable on both.

5. In **User banner text**, enter the text of the banner. Leave it empty for no banner.

6. In **User banner styling**, select a color. The first choice shows the text with no box around it. To design your own, select **Other, using custom CSS class name**, and enter a class name such as `userBanner--gold`.

7. Select **Save**.

If you entered a class name of your own, [add custom CSS](../../appearance/styles/add-custom-css.md) for that class to your style.

### Choose which banners appear

By default, a member shows the banners of all their groups, highest priority first. Members with **Display user as staff** selected when you [edit them](../users/edit-a-member.md) also get a "Staff member" banner in front of those. To change this for the whole board, which needs the **Manage options** admin permission:

1. Go to **Setup > Options > User options**.
2. Under **User banners**, change these settings:
   - **Show staff banner**: turn this off to remove the "Staff member" banner.
   - **Allow banner stacking**: turn this off to show only the highest priority banner.
   - **Show staff and group banner**: with stacking off, lets staff keep their highest priority group banner beside the staff one.
   - **Hide standard user title**: leaves the title out of posts when the member has a banner. A custom title set for that one member still shows.
3. Select **Save**.

## Check that it worked

Open a [thread](../../../concepts/content/threads-and-posts.md) with a post by a member of the group. The title and banner are under their name, beside the post. Banners and username styles also appear on the member's profile, but not everywhere a name is shown. Lists of threads, for example, use plain names.

If the title or username style is wrong, another of the member's groups probably has a higher **Display styling priority**, even if that group leaves the setting empty. If you lowered a priority and a member of three or more groups still has the wrong style, run **Rebuild user caches** in [Rebuild caches](../../system/logs-and-maintenance/rebuild-caches.md).

## Undo the change

Edit the group again, clear **Username CSS** and **User banner text**, select **Use the default user title ladder**, set **Display styling priority** back to its old number, then select **Save**.

If you changed **User banners**, set it back under **Setup > Options > User options**. On a new board, **Show staff banner** and **Allow banner stacking** are on, and the other two settings are off.

## Related

- [User titles](../../../concepts/members/user-titles.md): where a member's title comes from
- [User options](../../../reference/options/user.md): the **User banners** option and its defaults
- [Edit a member](../users/edit-a-member.md): change one member's groups
