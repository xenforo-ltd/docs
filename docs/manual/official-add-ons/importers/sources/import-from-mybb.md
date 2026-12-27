---
title: Import from MyBB
description: Copy the members, forums, threads and private messages of a MyBB 1.8 forum into XenForo.
type: how-to
covers:
  - acp-task:XFI:mybb
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

If you're moving from MyBB, the [XenForo Importers](../index.md) add-on can copy your MyBB 1.8 forum into a XenForo [board](../../../concepts/board/index.md). You need to be an administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

The import copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), custom user fields, members with their avatars, signatures and bans, forums with their user group permissions, [threads and posts](../../../concepts/content/threads-and-posts.md), polls and attachments. Each private message becomes a separate [direct message](../../../using/direct-messages/index.md). It doesn't copy thread prefixes, reputation, warnings or smilies.

## Before you start

:::warning
Threads and posts that were deleted in MyBB, but can still be restored there, become visible after the import. Delete them permanently in MyBB first.
:::

- [Prepare for the import](../prepare-for-an-import.md): install the add-on, [close your board](../../../running/system/logs-and-maintenance/close-the-board.md) and [back it up](../../../installing/back-up-and-move/back-up.md).
- Have MyBB's `config.php` file, for its database details and its list of super administrators. The database must be MySQL or a compatible one, such as MariaDB.
- MyBB's `uploads` folder, or a complete copy of it, must be on your board's server. It holds the attachments, and an `avatars` folder. Have its full path.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, select **MyBB 1.8**, then select **Continue...**.
3. Enter MyBB's database details. The server, port and username are filled in to begin with, so correct them if they're different. An empty field shows the name that its value has in `config.php`, such as `$config['database']['database']`. **MySQL table prefix** is the text that every MyBB table name starts with, often `mybb_`.
4. In **Force character set**, replace `utf-8` with the value of `$config['database']['encoding']`, such as `utf8`. Leave **Default language character set** as `utf-8`, unless your forum's language used another one.
5. In **MyBB uploads path**, enter the full path of the `uploads` folder. Select **Continue...**.
6. On the next page, leave everything under **Data to import** selected, unless there's something you don't want. **Retain content IDs**, if it's available, is selected by default. To decide whether to keep it, see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
7. Under **Users**, **Automatically merge users with the same email** is selected, so an old account with the same email address as a member of your board becomes part of that member's account. For the other choices, see [Imported users, merging and passwords](../imported-users-and-passwords.md).
8. In **Super administrator user IDs**, enter the value of `$config['super_admins']` from `config.php`: one user ID, or several separated by commas. Those who have their own admin permissions saved in MyBB become super administrators, with full access. Select **Continue...**.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to your board since you made it.
:::

9. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).

## Check that it worked

- Open some threads with polls and attachments, and compare the numbers that were under **Import totals** when you finalized with MyBB. An attachment that was placed inside the text of a post can lose its place there, because the importer gets its number wrong. The file itself is still attached to the post.
- Log in as an ordinary member, and check that private forums are still private. Check any forum that had a password too: the password isn't copied.
- Go to **Groups & permissions > Staff > Administrators**, and check what each administrator can do. MyBB's admin permissions don't match XenForo's exactly.
- Go to **Groups & permissions > Staff > Moderators**. Only members chosen as moderators of particular forums are there. [Add the others](../../../running/members/staff/index.md), such as super moderators, yourself.

When you're happy with the result, [redirect the old forum's links](../content-ids.md#redirect-old-links-from-other-software).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The importer only reads from MyBB, so you can correct the problem and import again.

## Related

- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move, including a practice import
- [Import requirements](../import-requirements.md)
- [An import stops or fails](../import-fails.md)
