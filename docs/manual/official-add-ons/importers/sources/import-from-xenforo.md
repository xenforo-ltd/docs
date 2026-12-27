---
title: Import or merge another XenForo forum
description: Merge the members, forums and content of a XenForo 2.0 to 2.3 board into yours.
type: how-to
covers:
  - acp-task:XFI:xenforo
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

You can copy the members, forums and content of one XenForo [board](../../../concepts/board/index.md) into another with the [XenForo Importers](../index.md) add-on, for a board on XenForo 2.0, 2.1, 2.2 or 2.3. If the board you're copying into is already in use, the two are merged: the imported content is added beside what it has. You need to be an administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md). Run it on the board you're keeping.

The import copies:

- [user groups](../../../concepts/groups-and-permissions/user-groups.md) you created, custom user and thread fields, and thread prefixes
- members, with their avatars, passwords, bans and warnings
- [direct messages](../../../using/direct-messages/index.md) and profile posts
- categories, forums, link forums and pages, with their permissions, moderators and watchers
- threads and posts, with their edit history, polls, tags and attachments
- likes from 2.0, or [reactions](../../../concepts/content/reactions.md) and bookmarks from 2.1 or later
- username changes, profile banners, votes and question solutions from 2.2 or later, and featured threads from 2.3.

It doesn't copy options, styles, add-ons and their data, [search forums](../../../running/forums-and-content/nodes/create-a-search-forum.md), user upgrades, two-step verification or connected accounts.

:::warning
Two things are copied only in part. Each profile post keeps only one of its comments, and the lists of people that members follow or ignore can lose some names. Tell your members before you shut the old board down.
:::

## Before you start

- [Prepare for the import](../prepare-for-an-import.md): install the add-on, [close your board](../../../running/system/logs-and-maintenance/close-the-board.md) and [back it up](../../../installing/back-up-and-move/back-up.md).
- If the old board is older than XenForo 2.0, [upgrade it](../../../installing/upgrade/index.md) first.
- Have the old board's database details. They're in its `src/config.php` file.
- The old board's `data` and `internal_data` folders, or complete copies of them, must be on your board's server. Have the full path of each. If the old board keeps its files in cloud storage, copy them back into these folders.
- If both boards have a custom field with the same field ID, XenForo treats them as one field and keeps yours. Check that the two hold the same kind of information.
- On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo**, select the entry with the old board's version, such as **XenForo 2.2**, then select **Continue...**.
3. Enter the old board's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**.
4. In **Data directory** and **Internal data directory**, enter the full paths of the old board's `data` and `internal_data` folders. Select **Continue...**.
5. On the next page, leave everything under **Data to import** selected, unless there's something you don't want. **Retain content IDs**, if it's available, is selected by default. To decide whether to keep it, see [Keeping content IDs during an import](../content-ids.md). Select **Continue...**.
6. Under **Users**, decide what happens when someone has an account on both boards. **Automatically merge users with the same email** and **Automatically merge users with the same username** aren't selected to begin with, so that person gets a second account with a changed email address. To join their accounts by email address instead, select the first. See [Imported users, merging and passwords](../imported-users-and-passwords.md). Select **Continue...**.

:::danger
You can't remove an import from your board afterward, or separate members it has merged. The only way back is to restore your backup, which also loses everything added to your board since you made it.
:::

7. Select **Start import**, and keep the browser window open. For a large forum, you can [run it from the command line](../run-an-import-from-the-command-line.md) instead.
8. When the **Finalize import** page opens, [finalize the import](../finalize-an-import.md).

## Check that it worked

- Open some of the imported forums and threads, and compare the numbers that were under **Import totals** when you finalized with the old board.
- Go to **Groups & permissions > Staff > Administrators**. The old board's administrators are administrators here too, unless their account was merged with one on your board, and its super administrators are super administrators. Other administrators keep their admin permissions only from a 2.0 board. From 2.1 or later they arrive with none, so [set their permissions](../../../running/members/staff/set-administrator-permissions.md). Remove anyone who shouldn't be.
- Log in as an ordinary member, and check that private forums are still private. The built-in user groups, such as **Registered**, keep your board's permissions, unless you chose to retain content IDs.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The importer only reads from the old board, so you can correct the problem and import again.

## Related

- [The import log table](../import-log-table.md): the list of old and new ID numbers that later imports need
- [Import from another Media Gallery](../../media-gallery/importing/import-from-xenforo-media-gallery.md)
- [Import from another Resource Manager](../../resource-manager/running/import-from-another-resource-manager.md)
- [An import stops or fails](../import-fails.md)
