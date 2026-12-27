---
title: Edit or lift a ban
description: Change a ban's length or reason, or remove it, from the member's profile or the admin control panel.
type: how-to
covers:
  - mod-action:XF:lift-member-ban
  - acp-task:XF:lift-a-ban
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

You can change how long a [ban](../../running/spam-and-safety/bans-and-warnings/index.md) lasts or the reason the member sees, or lift it so that they can use the board again. [Moderators](../concepts/moderators.md) with the **Ban users** [permission](../../concepts/groups-and-permissions/permissions.md) do this on the board. Administrators with the **Manage bans** [admin permission](../../concepts/groups-and-permissions/administrators.md) can do it in the [admin control panel](../../running/system/admin-control-panel/index.md). Either can change any ban, whoever set it.

A ban with an end date lifts itself, so you only need to act if you want it to end sooner.

## Before you start

- **If the spam cleaner banned the member by mistake**, lifting the ban doesn't bring back what it removed. Ask an administrator to [undo the spam cleaner action](../../running/spam-and-safety/spam/undo-a-spam-cleaner-action.md), which lifts the ban too.
- **If [warnings](../warnings/index.md) led to the ban**, lifting it doesn't remove them, so further warnings could ban the member again. You can also [expire or delete a warning](../warnings/expire-or-delete-a-warning.md).

## Steps

### On the board

1. Point at the banned member's name, for example beside one of their posts, or tap it on a touch screen. A card appears. Use the card, because you may not be able to open the [profile](../../using/profiles/view-a-profile.md) of a permanently banned member.
2. On the card, select the gear icon, then **Edit ban**. A window shows who banned the member, when, and when the ban ends.
3. Do one of these:
   - **To change the ban**, edit **Ban length** or **Reason for banning**, then select **Save**.
   - **To lift the ban**, select **Lift ban**. Check the name in the next window, then select **Lift ban** again.

If you can open the member's profile, the same **Edit ban** option is in its **Moderator tools** menu.

### In the admin control panel

1. Go to **Users > User discipline > Banned users**. The most recent bans come first.
2. Select the member's name.
3. Do one of these:
   - **To change the ban**, edit **Ban length** or **Reason for banning**, then select **Save**.
   - **To lift the ban**, select **Lift ban** at the top of the page, then **Lift** to confirm.

## Check that it worked

After you change a ban, open it again: **Ban ends** shows the new date, or **Never** for a permanent ban. After you lift one, the member's name is no longer crossed out on the board, and in the admin control panel they're gone from the **Banned users** list. They can use the board the next time they open a page.

XenForo doesn't tell the member that the ban has been lifted, so let them know if they're waiting to hear from you.

## Undo the change

If you lifted a ban by mistake, [ban the member again](./ban-a-member.md). You have to enter the reason and end date again.

## Related

- [Ban a member in the control panel](../../running/spam-and-safety/bans-and-warnings/ban-a-member.md)
- [View a member's warnings](../warnings/view-warnings.md): check their record before you decide
