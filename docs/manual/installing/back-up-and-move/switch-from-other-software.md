---
title: Switch from other forum software
description: Plan a move from phpBB, vBulletin or other forum software to XenForo, and find the importer for your software.
type: how-to
covers: []
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

If your community runs on other forum software, XenForo's importers can copy its members, forums, [threads and posts](../../concepts/content/threads-and-posts.md) into a XenForo [board](../../concepts/board/index.md). This is for the owner or administrator of the old forum. It takes some planning: practice the import first, then do the real one while the old forum is closed.

:::note[XenForo Cloud]
For a board on XenForo Cloud, XenForo can do the import for you. Contact XenForo for the cost. See [Move your board to XenForo Cloud](../../xenforo-cloud/subscription/move-a-board-to-cloud.md).
:::

## Before you start

- Back up your old forum, following its own instructions. The importers only read from it.

- Check that XenForo can import from your software and version:

  | Your software | Versions | Importer guide |
  | --- | --- | --- |
  | Discourse | 3.x (beta importer) | [Import from Discourse](../../official-add-ons/importers/sources/import-from-discourse.md) |
  | Invision Community | 4.x | [Import from Invision Community](../../official-add-ons/importers/sources/import-from-invision-community.md) |
  | MyBB | 1.8 | [Import from MyBB](../../official-add-ons/importers/sources/import-from-mybb.md) |
  | phpBB | 3.2, 3.3 | [Import from phpBB](../../official-add-ons/importers/sources/import-from-phpbb.md) |
  | SMF | 2.1 | [Import from SMF](../../official-add-ons/importers/sources/import-from-smf.md) |
  | vBulletin | 3.6, 3.7, 3.8 | [Import from vBulletin 3](../../official-add-ons/importers/sources/import-from-vbulletin-3.md) |
  | vBulletin | 4.x | [Import from vBulletin 4](../../official-add-ons/importers/sources/import-from-vbulletin-4.md) |
  | vBulletin | 5.x, 6.x | [Import from vBulletin 5 or 6](../../official-add-ons/importers/sources/import-from-vbulletin-5-or-6.md) |

  If you run an older version, upgrade the old forum to one in the table first. If your software isn't listed, XenForo has no official importer for it: [ask in the XenForo community](../../get-started/get-help.md) what others have used.

- Read the guide for your software to see what it copies. The importers don't copy your old forum's design or plugins. You rebuild those with [styles](../../concepts/styles-and-languages/styles.md) and [add-ons](../../concepts/board/add-ons.md).

- You need access to the old forum's database and files from the server that runs XenForo, and the **Import data** [administrator permission](../../concepts/groups-and-permissions/administrators.md).

## Steps

1. [Install XenForo](../install/index.md) with its own new database, beside the old forum. Members keep using the old one for now.
2. Install the **XenForo Importers** add-on and get ready, as described in [Prepare for an import](../../official-add-ons/importers/prepare-for-an-import.md).
3. Set up the parts of the board that don't come from the old forum, such as its [options](../../concepts/board/options.md), style and add-ons.
4. [Back up the new board](./back-up.md). This is the clean starting point for the real import.
5. Practice: [run the import](../../official-add-ons/importers/run-an-import.md), then [finalize it](../../official-add-ons/importers/finalize-an-import.md). Note how long it takes.
6. Check the result, using the list below. Write down anything you need to correct, and who should help.
7. Choose a date and tell your members. Close the old forum when the time comes.
8. [Restore the backup](./restore.md) from step 4, so that the practice import isn't mixed with the real one, then run and finalize the import again.
9. Point your domain at the new board, or [change the board's address](./change-url.md) to the one your members know.
10. Send visitors from old links to the right threads. For vBulletin, use the official [vBulletin link redirects](../../official-add-ons/vbulletin-redirects/index.md) add-on. For other software, ask in the XenForo community before you turn off the old forum.

## Check that it worked

- The numbers of members, threads and posts are close to those of the old forum.
- Several members can log in with their old username and password. See [Imported users, merging and passwords](../../official-add-ons/importers/imported-users-and-passwords.md).
- Private forums are still private. Check them while logged out, and as an ordinary member.
- Threads with attachments, images and polls look right.

## Undo the change

The import doesn't change the old forum, so you can open it again and point your domain back to it. Anything posted in XenForo stays only in XenForo.

## Related

- [Imports from other forum software](../../official-add-ons/importers/index.md)
- [Keeping content IDs during an import](../../official-add-ons/importers/content-ids.md): decide this before the real import
- [An import stops or fails](../../official-add-ons/importers/import-fails.md)
