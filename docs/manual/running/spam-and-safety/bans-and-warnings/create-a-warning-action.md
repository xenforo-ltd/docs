---
title: Create a warning action
description: Ban, discourage or restrict members automatically when their warning points reach a number you choose.
type: how-to
covers:
  - acp-task:XF:create-a-warning-action
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 8
---

A warning action is a penalty that XenForo applies by itself when a member's [warning points](../../../moderating/warnings/index.md) reach a number you choose. It can ban them, [discourage](./index.md) them (make the board slow and unreliable) or add them to [user groups](../../../concepts/groups-and-permissions/user-groups.md) that limit what they can do. A new board has no warning actions, so points have no effect until you add one. You need to be an administrator with the **Manage warnings** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

- [Create your warning types](./create-a-warning-type.md) first, so you know how quickly points add up.
- To limit members instead of banning them, [create a user group](../../members/groups-and-permissions/create-a-user-group.md) and set what they shouldn't do to [Never](../../../concepts/groups-and-permissions/permission-values.md), which overrides their other groups.

## Steps

1. In the admin control panel, go to **Users > User discipline > Warnings**.

2. Select **Add warning action**, or select an existing action to change it.

3. In **Points threshold**, enter the number of points that sets off the penalty.

4. Under **Action to take**, select **Ban**, **Discourage** or **Add to selected groups**. For groups, also select which ones.

5. Under **For time period**, choose how long the penalty lasts:

   | Choice | The penalty ends |
   | --- | --- |
   | **While at or above points threshold** | When the member's points fall below the threshold, as warnings expire or staff delete them |
   | **Permanent** | When staff end it, even if the points expire. Deleting a warning can also end it (see below) |
   | **Temporary** | After the time you enter, even if the points expire. Deleting a warning can also end it (see below) |

6. Select **Save**.

Staff can also expire a warning early or delete it. Deleting a warning that hasn't expired ends a permanent or temporary penalty too, if the member's points fall below the threshold.

Add more actions for a series of penalties, such as a group that can't post at 3 points and a ban at 6. A warning that takes a member past several thresholds sets off all of them.

## Check that it worked

The action is under **Warning actions**, below the warning types. It doesn't affect members who already have that many points: their total has to fall below the threshold and reach it again.

To see it work, [warn](../../../moderating/warnings/warn-for-content.md) a test member with enough points to reach the threshold, then look at their account in the admin control panel. Afterwards, delete the warning, which also ends the penalty.

## Undo the change

On the **Warnings** page, select the delete icon next to the action, then confirm. This stops it for the future, but doesn't end penalties that members already have. Those that depend on points or time still end as planned. To end one yourself:

- **Ban**: [lift the ban](../../../moderating/members/lift-a-ban.md). Its reason is "Rules violations".
- **Discouragement**: clear **Discouraged** on the member's account. See [Discourage a member](./discourage-a-member.md).
- **Groups**: [edit the member](../../members/users/edit-a-member.md) and clear the group.

## Related

- [View a member's warnings](../../../moderating/warnings/view-warnings.md)
- [Expire or delete a warning](../../../moderating/warnings/expire-or-delete-a-warning.md)
- [Ban, discourage and warn members](./index.md): how the penalties compare
