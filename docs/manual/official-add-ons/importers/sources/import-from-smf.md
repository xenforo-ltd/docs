---
title: Import from SMF
description: Copy the members, boards, topics and personal messages of an SMF 2.1 forum into XenForo.
type: how-to
covers:
  - acp-task:XFI:smf
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

If you're moving from Simple Machines Forum (SMF), the [XenForo Importers](../index.md) add-on can copy your SMF 2.1 forum into XenForo. You need to be an administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md).

What SMF calls a board, XenForo calls a forum, and an SMF topic is a XenForo [thread](../../../concepts/content/threads-and-posts.md). In XenForo, the [board](../../../concepts/board/index.md) is the whole installation.

The import copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), custom user fields, members with their avatars, signatures and bans, forums, threads, posts, polls and attachments. Each personal message becomes a separate [direct message](../../../using/direct-messages/index.md), without the people who received a blind copy. It doesn't copy smilies or likes.

:::warning
The access that guests and regular members had to each SMF board isn't copied, so a private board can become visible to everyone. Keep your XenForo board closed until you've set the permissions.
:::

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the add-on, [close your board](../../../running/system/logs-and-maintenance/close-the-board.md) and [back it up](../../../installing/back-up-and-move/back-up.md).
- Have the database details from SMF's configuration file. The database must be MySQL or a compatible one, such as MariaDB.
- SMF's attachment and avatar folders, or copies of them, must be on your board's server. Have the full path of each. SMF can use several attachment folders: you need them all.
- List your private and read-only boards in SMF, and who can use each one.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, select **SMF 2.1**, then select **Continue...**.
3. Enter SMF's database details. The server, port and username are filled in to begin with, so correct them if they're different. An empty field shows the name that its value has in SMF's configuration file, such as `$db_name`. **MySQL table prefix** is the text that every SMF table name starts with, often `smf_`.
4. In **Force character set**, replace `utf-8` with the database character set in SMF's configuration file, such as `utf8`. If the file doesn't set one, clear the field. Leave **Default language character set** as `utf-8`, unless your forum used another one. Select **Continue...**.
5. On the next page, leave everything under **Data to import** selected, unless there's something you don't want. **Retain content IDs**, if it's available, is selected by default. To decide whether to keep it, see [Keeping content IDs during an import](../content-ids.md). If you select **Users**, the forums, threads, posts and attachments are imported too, because SMF stores avatars as attachments. Select **Continue...**.
6. Under **Users**, **Automatically merge users with the same email** is selected, so an old account with the same email address as a member of your board becomes part of that member's account. For the other choices, see [Imported users, merging and passwords](../imported-users-and-passwords.md).
7. Check the paths, which come from SMF's settings. If you copied the folders to another place, enter the full paths of the copies:
   - **Avatar gallery directory** holds the ready-made avatars that members could choose from.
   - **Avatar uploads directory** appears only if SMF kept uploaded avatars in a folder of their own. It must be a folder that exists, even if you don't want the avatars.
   - **Attachment directories** has one box for each folder. Keep them in the same order. Files in a folder you leave out aren't imported.
8. Select **Continue...**.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to your board since you made it.
:::

9. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).
11. [Make each private forum private](../../../running/members/groups-and-permissions/make-a-forum-private.md) again, and [limit who can post](../../../running/members/groups-and-permissions/let-only-some-groups-post.md) in the read-only ones. Do this before you reopen your board.

## Check that it worked

- Open some threads with attachments, and compare the numbers that were under **Import totals** when you finalized with SMF.
- Log in as an ordinary member, and check that you can't see the private forums.
- Look at your polls. One that allowed several choices now allows one, and one that hid its results now shows who voted for what.
- Go to **Groups & permissions > Staff > Administrators**. Members whose main SMF group was the administrators' group are super administrators, with full access.
- Go to **Groups & permissions > Staff > Moderators**, and [check what each moderator can do](../../../running/members/staff/edit-or-remove-a-moderator.md). The permission to edit other members' posts isn't carried over for moderators of particular forums.

When you're happy with the result, [redirect the old forum's links](../content-ids.md#redirect-old-links-from-other-software).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The importer only reads from SMF, so you can correct the problem and import again.

## Related

- [Switch from other forum software](../../../installing/back-up-and-move/switch-from-other-software.md): plan the whole move, including a practice import
- [Import requirements](../import-requirements.md)
- [An import stops or fails](../import-fails.md)
