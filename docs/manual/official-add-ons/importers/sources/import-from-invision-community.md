---
title: Import from Invision Community
description: Copy the members, forums, topics, messages and files of an Invision Community 4.x site into XenForo.
type: how-to
covers:
  - acp-task:XFI:invision-community
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 7
---

If you're moving from Invision Community 4.x, you can copy its members, forums, topics (as [threads](../../../concepts/content/threads-and-posts.md)), private messages (as [direct messages](../../../using/direct-messages/index.md)) and attachments into your XenForo [board](../../../concepts/board/index.md). An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

The import also copies [user groups](../../../concepts/groups-and-permissions/user-groups.md), [profile fields](../../../concepts/content/custom-fields.md), avatars, status updates (as [profile posts](../../../using/profiles/post-on-profiles.md)), [moderators](../../../moderating/concepts/moderators.md), archived posts, [tags](../../../using/posting/tag-a-thread.md), [polls](../../../using/posting/add-a-poll.md) and [reactions](../../../concepts/content/reactions.md). It doesn't copy who can see each forum, warnings, members' ignore lists or the old site's design.

:::warning
Forum permissions aren't copied, so a private forum on the old site can be read by everyone who can view your board. Keep the board closed until you've set the permissions.
:::

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the **XenForo Importers** add-on, [back up your board](../../../installing/back-up-and-move/back-up.md) and [close it](../../../running/system/logs-and-maintenance/close-the-board.md).
- Write down which forums were private, and who could see and post in each one.
- If your board already has members, expect some duplicates. This import can't merge an old member into an account with the same email address or username, so it adds a second account and changes the clashing email address or username. See [Imported users, merging and passwords](../imported-users-and-passwords.md).
- Have the old database's details. They're in the `conf_global.php` file in Invision Community's main folder.
- Invision Community's main folder, or a copy that has its `uploads` folder, must be on your board's server. Have its full path.
- On XenForo Cloud, XenForo can do the import for you. See [Move your board to XenForo Cloud](../../../xenforo-cloud/subscription/move-a-board-to-cloud.md).

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo**, select **Invision Community Forums 4.x**, then select **Continue...**.
3. Enter the old database's details. XenForo fills in its own **MySQL server**, **MySQL username** and **MySQL port**, so change them if the old ones are different. Fill in **MySQL table prefix** if `conf_global.php` has one.
4. In **Path to Invision Community root**, enter the full path of the folder that contains `uploads`, not of `uploads` itself. Select **Continue...**.
5. On the next page, clear anything under **Data to import** that you don't want. You can't add it once the import has started. Decide whether to select **Retain content IDs**, if it's available: see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
6. Check the three user group IDs: **Guest user group ID**, **Member user group ID** and **Admin user group ID**. XenForo reads them from `conf_global.php` if it's in the folder you gave, and otherwise suggests `2`, `3` and `4`. Members of these groups go into XenForo's [own groups](../../../concepts/groups-and-permissions/built-in-user-groups.md), so a wrong number puts members in the wrong group.
7. In **Poll question import choice**, choose which question to keep when a poll has several. A XenForo poll has only one. Select **Continue...**.
8. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
9. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).
10. [Set the permissions](../../../running/members/groups-and-permissions/set-node-permissions.md) of every forum that not everyone should see.

## Check that it worked

- Before you complete the import, compare the numbers under **Import totals**, on the **Finalize import** page, with the old site. If **Attachments** is far too low, files may be missing from `uploads`. XenForo skips those without telling you.
- Before you open the board, [analyze an ordinary member's permissions](../../../running/members/groups-and-permissions/analyze-permissions.md) in a forum that should be private. After you open it, look at the board while logged out too.
- Go to **Groups & permissions > Staff > Administrators**. The old site's administrators can now use your admin control panel, but aren't super administrators. [Change what each one can do](../../../running/members/staff/set-administrator-permissions.md) if you need to.

When you're happy with the result, [redirect the old forum's links](../content-ids.md#redirect-old-links-from-other-software).

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The import only reads the old forum, so you can run it again.

## Related

- [Import from Invision Community Gallery](../../media-gallery/importing/import-from-invision-gallery.md)
- [Make a forum private](../../../running/members/groups-and-permissions/make-a-forum-private.md)
- [An import stops or fails](../import-fails.md)
