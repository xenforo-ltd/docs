---
title: User group promotions
description: How promotions move members into user groups automatically when they meet criteria, and how often they're checked.
type: explanation
covers:
  - concept:XF:user-group-promotions
replaces:
  - /manual/access-privileges/promotions
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A user group promotion adds members to one or more [user groups](./user-groups.md) automatically when they meet conditions you set, and takes them out again when they no longer do. Administrators use promotions to reward active members, to relax limits on new ones, or to give a group a banner or title that members earn. They're under **Groups & permissions > User group promotions** in the [admin control panel](../board/index.md).

## What a promotion does

A promotion has two parts: the groups to add, and the [criteria](../board/criteria.md) a member must meet. Criteria are conditions such as "has posted at least 5 messages" or "has been registered for at least 30 days". If you choose several, the member must meet all of them.

Promotions only add secondary groups. They never replace the member's primary group or remove other groups.

For example, to check new members' first posts, create a "Trusted" group with **Submit content without approval** set to **Yes**, and a promotion that adds members to it once they have five messages. Then set the same permission to **No** in the **Registered** group, so that everyone else's posts wait for a moderator to approve them. A post counts toward the five only once it's approved. Use **No**, not **Never**, in **Registered**: a group can't give back something that's set to [**Never**](./permission-values.md). [Promote members automatically](../../running/members/groups-and-permissions/promote-members-automatically.md) has the steps, in an order that doesn't hold up your existing members.

## When members are checked

XenForo checks a member against every active promotion:

- **once an hour**, if they've been active in the last two hours. A [cron entry](../system/cron-entries.md) (a scheduled task) does this
- **when they come back** to the board after a break of more than 30 minutes
- **when they register**.

A member who has just met the criteria may therefore wait up to an hour. Members who stay away aren't checked, so they keep the groups they had, and aren't added to new ones, until they next visit. To check every member at once, use **Rebuild user group promotions** on the [**Rebuild caches**](../../running/system/logs-and-maintenance/rebuild-caches.md) page, under **Tools > Data maintenance > Rebuild caches**.

## When a member no longer qualifies

At the next check, XenForo removes the member from the promotion's groups. They stay in a group that another promotion, a [user upgrade](../members/user-upgrades-and-payments.md) or a similar automatic change also gives them. If the only other reason is that an administrator added them by hand, they're still removed.

You can overrule the criteria for one member by [applying a promotion by hand or blocking it](../../running/members/groups-and-permissions/promote-or-demote-a-member.md). XenForo then leaves that member as you set them, whether or not they meet the criteria.

## Changing or stopping a promotion

Turning off or deleting a promotion doesn't remove anyone from its groups. It stops members being added, and also stops them being removed. Changing the groups of an existing promotion doesn't move the members who already have it.

To take everyone out, either remove the group from those members with a [batch update](../../running/members/users/batch-update-members.md), or [delete the group](../../running/members/groups-and-permissions/delete-a-user-group.md) if nothing else uses it.

## Related

- [Promote members automatically](../../running/members/groups-and-permissions/promote-members-automatically.md)
- [Change a member's user groups](../../running/members/users/edit-a-member.md)
- [Criteria](../../reference/criteria.md): every condition you can use
