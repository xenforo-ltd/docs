---
title: Create a member statistic
description: Add a list to the members page, such as members with the most messages, using user criteria and a sort order.
type: how-to
covers:
  - acp-task:XF:create-a-member-statistic
  - acp-navigation:XF:memberStats
  - route:XF:admin:member-stats
replaces:
  - /manual/users/member-stats
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

A member statistic is a list of members on the members page, which people open from **Members** in the board's navigation. Each one picks out members and puts them in an order, such as the members with the most messages. A new board has six, including **Most messages** and **Staff members**. Create your own to put other members on show, such as the most active people in one [user group](../../../concepts/groups-and-permissions/user-groups.md). You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Steps

1. In the admin control panel, go to **Users > Member statistics**.

2. Select **Add member stat**.

3. Enter a **Title**, which people see, and a **Member stat key**, which is part of the list's web address. The key can have letters, numbers and underscores, up to 50 characters.

4. In **User criteria**, choose who can be on the list:

   - **All valid users** includes everyone except banned members and accounts that [aren't fully valid](../../../concepts/members/user-states.md), such as those waiting for email confirmation.
   - **Searcher criteria** opens a form where you narrow that down, for example by user group or **Message count between**. Members must match everything you fill in.

5. In **Sort**, choose what the list is ordered by and the direction. For the highest number first, choose **Descending**.

6. Leave **PHP callback** and **Visibility callback** empty. They're for custom code written by a developer.

7. To show the list only to some people, choose a [permission](../../../concepts/groups-and-permissions/permissions.md) in **Permission limit**. Only people with that permission see it.

8. In **Options**, choose how the list appears:

   - **Show value** puts the number or date you sorted by next to each member. It also leaves out members whose value is 0.
   - **Show on overview tab** includes the first five members on the **Overview** tab, the first page people see.

9. Set **User limit**, the number of members on the full list, and **Display order**. Lists with lower numbers come first.

10. Leave **Enable cache and cache for X minutes** selected. XenForo then saves the list and works it out again after that time, 60 minutes unless you change it, rather than each time someone opens the page. Changes you save to who is on the list, its order or its **User limit** show straight away.

11. Leave **Member stat is active** selected, then select **Save**.

## Check that it worked

On the board, select **Members** in the navigation. Your list is on the overview, if you chose that. Its title is also in the menu at the side; on a narrow screen, select the **Members** button at the top of the page to open that menu. Select the title to see the full list.

If the list isn't there, check **Permission limit**. A list with nobody on it doesn't show on the overview.

## Undo the change

To hide a list, turn off the switch next to it in **Users > Member statistics**. To delete one you created, select the delete icon next to it, then select **Delete**. You can't delete the lists that come with XenForo, or change who is on them. You can turn them off, and change their **User limit**, **Display order** and **Show on overview tab** settings.

## Related

- [Browse the members list](../../../using/profiles/members-list.md): what members see
- [User and page criteria](../../../concepts/board/criteria.md): how **Searcher criteria** works as a search
- [Set up a widget](../../appearance/navigation-and-widgets/set-up-a-widget.md): show a member statistic on other pages with the **Member stat** widget
- [User options](../../../reference/options/user.md): turn on a list of all registered members
- [General permissions](../../../reference/permissions/general.md): **View member lists** decides who can open the members page
