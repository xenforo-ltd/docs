---
title: Edit or remove a moderator
description: Change a moderator's permissions or user groups, switch them between types, or take the role away.
type: how-to
covers:
  - acp-task:XF:edit-or-remove-a-moderator
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

You can change what a [moderator](../../../moderating/concepts/moderators.md) is allowed to do, or take the role away when they stop helping. You need to be an administrator with the **Manage users and moderators** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Note the moderator's permissions, user groups and staff setting, in case you want to go back. There's no button to restore them.

## Steps

Moderators are listed in the [admin control panel](../../system/admin-control-panel/index.md) at **Groups & permissions > Staff > Moderators**. **Super moderators**, who moderate the whole board, come first. **Content moderators** are listed by name, with each forum or category they moderate below. To see one person's forums only, use the **Filter** menu above that list.

### Change what a moderator can do

1. Go to **Groups & permissions > Staff > Moderators**.
2. Select the super moderator's name. For a content moderator, select the forum below their name.
3. Change the [permissions](../../../concepts/groups-and-permissions/permissions.md), **Add moderator to user groups** or **Display user as staff**. [Add a super moderator](./add-a-super-moderator.md) says what each one does.
4. Select **Save**.

For someone who moderates several forums, **Forum moderator permissions** apply to the forum you opened. Everything else on the form applies to all of them.

### Change the type of moderator

- **From forum moderator to super moderator:** [add them as a super moderator](./add-a-super-moderator.md) and select their permissions for the whole board. Their forums stay in the list.
- **From super moderator to forum moderator:** [remove them](#remove-a-moderator), then [add them to each forum](./add-a-forum-moderator.md).

### Remove a moderator

1. Go to **Groups & permissions > Staff > Moderators**.
2. Select the delete icon next to the super moderator, or next to the forum that a content moderator should stop moderating.
3. Select **Delete** to confirm.

What this removes depends on what you chose:

- **A super moderator** loses the whole role, including any single forums they moderate.
- **A forum** takes away the permissions for that forum only. If it was their last one and they aren't a super moderator, they lose the whole role.

When someone loses the whole role, XenForo clears the moderator permissions set for them alone, takes them out of the user groups selected in **Add moderator to user groups**, and turns off **Display user as staff**. If they're also an [administrator](../../../concepts/groups-and-permissions/administrators.md), they still are, but you need to [turn the staff setting back on](../users/edit-a-member.md) if you want it.

## Check that it worked

The **Moderators** page shows the change. Someone who has lost the whole role no longer has the **Moderator** menu at the top of the board. If they can still use a moderation tool, one of their user groups, or a permission set for them in that forum, allows it: [analyze their permissions](../groups-and-permissions/analyze-permissions.md) to find which.

## Undo the change

Edit the moderator again, or add them again, and select the same permissions, user groups and staff setting.

## Related

- [Set an administrator's permissions](./set-administrator-permissions.md): also how to remove an administrator
- [View the moderator log](../../system/logs-and-maintenance/view-the-moderator-log.md): see what a moderator has done
- [Ban a member in the control panel](../../spam-and-safety/bans-and-warnings/ban-a-member.md): moderators can't be banned until you remove the role
