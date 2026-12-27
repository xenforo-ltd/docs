---
title: Promote members automatically
description: Add members to a user group when they meet conditions such as message count or days registered, and remove them when they don't.
type: how-to
covers:
  - acp-task:XF:create-a-user-group-promotion
  - acp-navigation:XF:userGroupPromotions
  - route:XF:admin:user-group-promotions
replaces:
  - /manual/access-privileges/promotion-birthday
  - /manual/access-privileges/promotion-new-users
  - /manual/access-privileges/promotions/examples
  - /manual/access-privileges/promotions/examples/promotion-birthday
  - /manual/access-privileges/promotions/examples/promotion-new-users
verified: "2.3.15@0d08fab"
sidebar_position: 11
---

A [user group promotion](../../../concepts/groups-and-permissions/user-group-promotions.md) adds members to a [user group](../../../concepts/groups-and-permissions/user-groups.md) while they meet conditions you choose, such as a number of messages. Use one to relax limits as new members prove themselves, or to give out a banner that members earn. You need to be an administrator with the **Manage user groups** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

[Create the user group](./create-a-user-group.md) that the promotion adds members to, with the permissions or banner they should get. Two examples:

- **Check new members' first posts:** create a "Trusted" group with **Submit content without approval** set to **Yes**. When the promotion is set up and you've checked every member (see the end of [Steps](#steps)), [set the same permission](./set-user-group-permissions.md) to **No** for the **Registered** group, so that other members' posts wait for a [moderator's approval](../../../moderating/approvals/approval-queue.md). If you do that first, posts by your existing members wait too.
- **Birthday banner:** create a "Birthday today" group with a [banner](./style-a-user-group.md) such as "It's my birthday!" and no permissions.

## Steps

1. In the admin control panel, go to **Groups & permissions > User group promotions**.
2. Select **Add promotion**.
3. Enter a **Title**. Only administrators see it.
4. Under **Add user to user groups**, select the group.
5. Select the **Apply this promotion while...** tab, then select the [criteria](../../../concepts/board/criteria.md) (the conditions). A member must meet all of them, and you need at least one. For the examples:
   - "Trusted": **User has posted at least X messages**, with 5. A post that waits for approval counts only once it's approved.
   - "Birthday today": **User's birthday is today**.
6. Leave **Promotion is active** selected on the **Promotion options** tab, then select **Save**.

XenForo checks members who have been on the board in the last two hours, once an hour. To check them now, select **Run now** on the **User group promotions** page, then **Run now** again to confirm. This needs the **Manage cron entries** admin permission.

To check every member, including those who haven't visited lately, go to **Tools > Data maintenance > Rebuild caches** and select **Rebuild now** under **Rebuild user group promotions**. This needs the **Rebuild caches** admin permission.

## Check that it worked

On the **User group promotions** page, select **Manage promoted users**. Under **Search promotion history**, choose your promotion and select **Search**. Each member who has it is listed with the date and "Automatically promoted".

Members lose the group at the next check after they stop meeting the criteria, even if an administrator had also added them to it by hand. Someone who stays away isn't checked, so a birthday banner can stay on a member's posts until they next visit.

## Undo the change

Turning off or deleting a promotion leaves its members in the group. To take them out first:

1. Select the promotion in the list. On the **Apply this promotion while...** tab, also select **User is a guest**. No member meets that, so nobody qualifies any more. Select **Save**.
2. Run **Rebuild user group promotions**, as described under [Steps](#steps), which needs the **Rebuild caches** admin permission. XenForo removes everyone who was promoted automatically, except from groups that another promotion or a user upgrade also gives them.
3. [Demote any member you promoted by hand](./promote-or-demote-a-member.md).
4. Turn off the switch next to the promotion in the list, or delete it with the delete icon. Deleting it also deletes its history.

## Related

- [Criteria](../../../reference/criteria.md): every condition you can use
- [Promote or demote a member](./promote-or-demote-a-member.md): overrule the criteria for one person
- [Batch update members](../users/batch-update-members.md): change many members' groups once
- [Create a user upgrade](../user-upgrades/create-a-user-upgrade.md): add members to a group when they pay
