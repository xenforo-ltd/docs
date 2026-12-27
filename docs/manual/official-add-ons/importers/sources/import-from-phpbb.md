---
title: Import from phpBB
description: Copy the members, forums, topics and private messages of a phpBB 3.2 or 3.3 forum into XenForo.
type: how-to
covers:
  - acp-task:XFI:phpbb
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If you're moving from phpBB, the [XenForo Importers](../index.md) add-on can copy your phpBB 3.2 or 3.3 forum into a XenForo [board](../../../concepts/board/index.md). You need to be an administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The import copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), custom user fields, members with their avatars, signatures and bans, forums, topics (XenForo calls them [threads](../../../concepts/content/threads-and-posts.md)), posts, polls and attachments. Each private message becomes a separate [direct message](../../../using/direct-messages/index.md). It doesn't copy smilies, or lists of friends and foes, and sticky topics become ordinary threads.

:::warning
phpBB's forum permissions aren't copied. A private forum starts with your board's normal permissions, so everyone who can read your other forums can read it. Keep the board closed until you've set the permissions.
:::

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the add-on, [close your board](../../../running/system/logs-and-maintenance/close-the-board.md) and [back it up](../../../installing/back-up-and-move/back-up.md).
- Have the database details from phpBB's configuration file. The database must be MySQL or a compatible one, such as MariaDB.
- phpBB's folders of uploaded avatars (`images/avatars/upload`) and attachments (`files`), or copies of them, must be on your board's server. Have the full path of each.
- List your private and read-only forums in phpBB, and who can use each one.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, select **phpBB 3.2, 3.3**, then select **Continue...**.
3. Enter phpBB's database details. The server, port and username are filled in to begin with, so correct them if they're different. An empty field shows the name that its value has in phpBB's configuration file, such as `$dbname`. Include the **MySQL table prefix**, the text that every phpBB table name starts with.
4. In **Avatar path** and **Attach path**, enter the full paths of the two folders. Select **Continue...**.
5. On the next page, leave everything under **Data to import** selected, unless there's something you don't want. **Retain content IDs**, if it's available, is selected by default. To decide whether to keep it, see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
6. Under **Users**, **Automatically merge users with the same email** is selected, so an old account with the same email address as a member of your board becomes part of that member's account. For the other choices, see [Imported users, merging and passwords](../imported-users-and-passwords.md). Select **Continue...**.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to your board since you made it.
:::

7. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
8. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).
9. [Make each private forum private](../../../running/members/groups-and-permissions/make-a-forum-private.md) again, and [limit who can post](../../../running/members/groups-and-permissions/let-only-some-groups-post.md) in the read-only ones. Do this before you reopen the board.

## Check that it worked

- Open some threads with attachments and polls, and compare the numbers that were under **Import totals** when you finalized with phpBB.
- Log in as an ordinary member, and check that you can't see the private forums.
- Go to **Groups & permissions > Staff > Administrators**. phpBB's founders are super administrators, with full access. Its other administrators are in the **Administrative** group, but can't open the admin control panel until you [add them as administrators](../../../running/members/staff/add-an-administrator.md).
- Go to **Groups & permissions > Staff > Moderators**. Only members chosen as moderators of particular forums are there. [Add the others](../../../running/members/staff/index.md), such as global moderators, yourself.
- [Stick](../../../moderating/threads/stick-a-thread.md) the threads that were sticky in phpBB.

When you're happy with the result, [redirect the old forum's links](../content-ids.md#redirect-old-links-from-other-software).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The importer only reads from phpBB, so you can correct the problem and import again.

## Related

- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move, including a practice import
- [Import requirements](../import-requirements.md)
- [An import stops or fails](../import-fails.md)
