---
title: Expire or delete a warning
description: End a warning early, change its expiry or remove it.
type: how-to
covers:
  - mod-action:XF:expire-delete-warnings
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

A [moderator](../concepts/moderators.md) with the **View warning details** [permission](../../concepts/groups-and-permissions/permissions.md) can end a [warning](./index.md) before its time. Expire it when the member has served enough of it but the record should stay. Delete it when it shouldn't have been given. You can also change when it expires.

| | Expire | Delete |
| --- | --- | --- |
| Record of the warning | Stays, marked as expired | Removed for good |
| Its points, and any user groups that came with it | Taken away | Taken away |
| Penalty that lasts while the member has enough points | Ends if they no longer do | Ends if they no longer do |
| Penalty for a set time, or a permanent one | Stays | Ends if the member no longer has enough points for it |
| [Public warning](./delete-or-annotate-warned-content.md) on the content | Stays | Removed |

Deleting a warning that has already expired removes only the record and the public warning. Its points and groups have gone, and penalties don't change.

## Before you start

- With **View warning details** alone, you can expire or delete warnings you gave yourself.
- For warnings that others gave, you also need **Delete all warnings**, which covers expiring them too.

## Steps

### Expire a warning or change its expiry

1. [Open the member's warnings](./view-warnings.md) and select the warning. You can also select **View warning** below the content it was for.
2. Select the **Update warning** tab. It isn't there if the warning has already expired.
3. Keep **Expire now**, or select **Expire in** and enter a number of days, weeks, months or years. The time counts from now, not from when the warning was given.
4. Select **Save**.

### Delete a warning

1. [Open the member's warnings](./view-warnings.md) and select the warning. The **Delete warning** tab is already open. An expired warning has no tabs.

2. Select **Confirm deletion**.

   :::danger
   Deleting a warning removes it from the member's record. This can't be undone.
   :::

3. Select **Delete**.

## Check that it worked

Open the **Warnings** tab on the member's profile. An expired warning is faded and a deleted one is gone, and **Warning points** below the list no longer includes its points. If you deleted the member's only warning, the tab is gone too. If you changed the expiry, the new date is in the **Expiry** column.

If a ban stays after you expire a warning, [lift the ban](../members/lift-a-ban.md) yourself.

## Undo the change

- **A new expiry:** set another one in the same way, while the warning hasn't expired. To make it never expire, enter 100 years.
- **An expired or deleted warning:** you can't bring it back, only [warn the member again](./warn-a-member.md). To warn for the same content after a warning has expired, delete the old warning first.

## Related

- [Create a warning action](../../running/spam-and-safety/bans-and-warnings/create-a-warning-action.md): how administrators set up the penalties
- [Send a message with a warning](./send-a-message-with-a-warning.md)
