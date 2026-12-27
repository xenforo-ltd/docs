---
title: Import from another Media Gallery
description: Merge the gallery from a XenForo Media Gallery 2.0 to 2.3 site, including categories, permissions, albums, media, ratings, comments and tags.
type: how-to
covers:
  - acp-task:XFMG:import-from-earlier-xfmg
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 2
---

If you're merging another XenForo [board](../../../concepts/board/index.md) into yours, you can bring its [Media Gallery](../index.md) too. The old gallery can be version 2.0, 2.1, 2.2 or 2.3. Its content is added beside what your gallery already has. An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

The import copies:

- [categories](../concepts/categories.md), their [permissions](../concepts/permissions.md) and custom media fields
- [albums](../concepts/albums.md), with their privacy settings and the members they're shared with
- media items, with their image notes, thumbnails and watermarks
- ratings, comments and [tags](../posting/tag-media.md)
- likes from 2.0, or [reactions](../../../concepts/content/reactions.md) and bookmarks from 2.1 or later
- which media are featured, from 2.3

:::warning
Media embedded from other sites, such as YouTube videos, aren't copied. Only uploaded files are. List the embedded items in the old gallery before you shut it down, so that you can [add them again](../posting/embed-media-from-another-site.md).
:::

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Import the old forum's members first, with [Import or merge another XenForo forum](../../importers/sources/import-from-xenforo.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes. The gallery import uses it to match old members to new ones.
- Have the old board's database details. They're in its `src/config.php` file.
- The old board's `data` and `internal_data` folders, or complete copies of them, must be on your board's server. Have the full path of each.
- If both galleries have a custom media field with the same field ID, XenForo treats them as one field and keeps yours. Check that the two hold the same kind of information.
- Check that [personal albums are turned on](../running/turn-on-personal-albums.md). While they're off, nobody can see imported personal albums.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.
:::

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, find **Import target: XenForo Media Gallery**. Select the **XenForo Media Gallery** entry with the old gallery's version, then select **Continue...**. Check the version first, because XenForo doesn't notice every wrong choice.
3. Enter the old board's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**.
4. In **Data directory** and **Internal data directory**, enter the full paths of the old board's `data` and `internal_data` folders.
5. In **Forum import log**, enter the name of the log table from the forum import, then select **Continue...**.
6. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your gallery is empty. It's then selected by default. It keeps the old ID numbers, but deletes **Example category**, the one the Media Gallery is installed with. If you use that category, make sure **Retain content IDs** is clear.
7. Leave **Import log table name** as it is, then select **Continue...**.
8. The next page says "No step configuration necessary." Select **Continue...**.
9. Select **Start import**, and keep the browser window open. For a large gallery, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, select **Finalize import**.
11. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
12. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported media.

## Check that it worked

Open the gallery and look at a category, an album and a few media items. Pictures should open, and show the right member. Then compare the numbers from **Import totals** with the old gallery. A lower number for **Media items** means that some were embedded from other sites, or that their files weren't in the folders you gave.

Log in as an ordinary member too, and check that private categories are still private.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old gallery isn't changed, so you can import it again.

## Related

- [Media Gallery imports](./index.md): what every gallery import has in common
- [Set media category permissions](../running/set-category-permissions.md)
- [Media Gallery options](../reference/options.md): the import doesn't copy the old gallery's options
- [An import stops or fails](../../importers/import-fails.md)
