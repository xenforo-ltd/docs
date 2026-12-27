---
title: Undo a spam cleaner action
description: Use the spam cleaner log to lift the ban and restore the content when a genuine member was treated as a spammer.
type: how-to
covers:
  - acp-task:XF:undo-a-spam-cleaner-action
  - acp-navigation:XF:spamCleanerLog
  - route:XF:admin:logs/spam-cleaner
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

If someone used the [spam cleaner](./index.md) on a genuine member, you can lift the ban and bring back most of what it removed. You do this from the spam cleaner log, which lists every time the cleaner was used. You need to be an administrator with the **View logs** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

## Before you start

Check what you can expect to get back:

| What the cleaner did | What restoring does |
| --- | --- |
| Banned the member | Lifts the ban |
| Removed threads and messages from public view | Shows them again |
| Moved threads to another forum | Moves them back |
| Permanently deleted threads or messages | Nothing. They can't be brought back. |
| Deleted direct messages | Nothing. They're always permanently deleted. |
| Removed the avatar and profile banner with the ban | Nothing. The member has to upload them again. |
| Closed reports about the member's content | Nothing. The reports stay resolved. |

Which of these happened depends on what was selected at the time and on [how the cleaner is configured](./configure-the-spam-cleaner.md).

Restoring shows every thread and message the cleaner hid, even one that was waiting for approval or that a moderator had already deleted before the cleaner ran. Plan to look through the member's content afterwards.

## Steps

1. In the admin control panel, go to **Logs > Spam > Spam cleaner log**. The newest entries come first.
2. Find the member under **User**. **Applied by** shows who used the cleaner, and **Application date** shows when.
3. Select **Restore** at the end of the row.
4. Check the member's name, then select **Restore** to confirm.

## Check that it worked

The **Restored** column shows the date instead of **No**. This means the restore ran, not that everything came back. Open the member's profile on the board to check that the ban is gone and their posts are there.

If the cleaner reported the member to Stop Forum Spam, restoring doesn't withdraw the report. XenForo sends reports only if you [turned that on](./set-up-spam-checks.md).

## Undo the change

You can't reverse a restore from the log. If the member was a spammer after all, [use the spam cleaner again](../../../moderating/members/clean-up-a-spammer.md).

## Related

- [Configure the spam cleaner](./configure-the-spam-cleaner.md): keep spam recoverable, and protect established members
- [Edit or lift a ban](../../../moderating/members/lift-a-ban.md): lift only the ban, without restoring content
- [Undelete threads and posts](../../../moderating/threads/undelete.md): bring back single items
- [Soft deletion and permanent deletion](../../../concepts/content/soft-and-permanent-deletion.md)
