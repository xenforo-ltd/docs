---
title: Create a trophy
description: Create a trophy that members earn automatically when they meet criteria, worth a number of trophy points.
type: how-to
covers:
  - acp-task:XF:create-a-trophy
  - acp-navigation:XF:trophies
  - route:XF:admin:trophies
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

A [trophy](../../../concepts/members/trophies.md) is an award that XenForo gives members automatically when they meet conditions you set, such as posting 500 messages. Each trophy is worth a number of trophy points. On a new board, a member's points decide the [title under their name](./edit-the-user-title-ladder.md). You need to be an administrator with the **Manage trophies** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- Check that **Enable trophies** is selected, below the list at **Users > User customization > Trophies**. It is on a new board. Changing it needs the **Manage options** admin permission.
- Decide on the conditions carefully. Members keep a trophy even if you change its conditions later.

## Steps

1. In the admin control panel, go to **Users > User customization > Trophies**.

2. Select **Add trophy**.

3. Enter a **Title**, such as "Regular contributor".

4. In **Trophy points**, enter what the trophy is worth. On a new board, the trophies are worth from 1 to 30 points.

5. In **Description**, say what members have to do to get it. Members see this with the title.

6. Select the **Award this trophy if...** tab, then select each condition. For example, select **User has posted at least X messages** and enter 500. You must select at least one, here or on the **User field criteria** tab, which uses the answers in your [custom user fields](./add-a-custom-user-field.md).

   A member must meet every condition you select, not only one of them. See [User and page criteria](../../../concepts/board/criteria.md).

7. Select **Save**.

XenForo checks whether a member has earned a trophy when they register and when they come back to the board after a break. It also checks members who have been active in the last two hours once an hour. Each member who gets the trophy receives an [alert](../../../using/notifications/read-your-alerts.md), unless they've turned those alerts off.

To check every member now, go to **Tools > Data maintenance > Rebuild caches** and, under **Rebuild trophies**, select **Rebuild now**. This needs the **Rebuild caches** admin permission. On a board with many existing members, a condition that's easy to meet can send a lot of alerts at once.

## Check that it worked

On the board, select your username (on a narrow screen, your avatar) at the top of the page, then select the number next to **Trophy points**. This lists your trophies. Select **View all available trophies**: the new trophy is in the list, with its description and points.

## Undo the change

Edit the trophy to change its title, description or points. If you change the points, XenForo updates the total of every member who has it.

To take the trophy away from everyone, delete it:

1. Go to **Users > User customization > Trophies**.

   :::danger
   Deleting a trophy takes it, and its points, from every member who has it. This can't be undone.
   :::

2. Select the delete icon next to the trophy, then select **Delete**.

## Related

- [Criteria](../../../reference/criteria.md): every condition you can use
- [Reaction score, trophies and points](../../../using/profiles/reaction-score-trophies-and-points.md): what members see
- [Promote members automatically](../groups-and-permissions/promote-members-automatically.md): add members to a user group when they meet conditions
- [Rebuild caches and counters](../../system/logs-and-maintenance/rebuild-caches.md)
