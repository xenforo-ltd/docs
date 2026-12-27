---
title: Import from Invision Community Gallery
description: Copy the albums, images, ratings and comments of an Invision Community 4.x gallery into the XenForo Media Gallery.
type: how-to
covers:
  - acp-task:XFMG:import-invision-gallery
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 3
---

If you've moved an Invision Community 4.x forum to XenForo, you can bring its Gallery into the [XenForo Media Gallery](../index.md). An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this, after importing the forum itself.

The import copies [categories](../concepts/categories.md), [albums](../concepts/albums.md), media files, ratings, comments and tags. It doesn't copy reactions, the text of reviews (only their star rating) or category permissions.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Import the old forum's members first, with [Import from Invision Community](../../importers/sources/import-from-invision-community.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes. The gallery import uses it to match old members to new ones.
- Have the old database's details. They're in the `conf_global.php` file in Invision Community's main folder.
- Invision Community's `uploads` folder, or a complete copy, must be on your board's server. Have the full path of the folder that contains it.
- Only file types your gallery allows are copied. Add any that are missing to **Allowed image extensions**, **Allowed video extensions** or **Allowed audio extensions**, in **Setup > Options > XenForo Media Gallery**.
- [Close the board](../../../running/system/logs-and-maintenance/close-the-board.md) while you import. Until you set permissions, a category that was private may be visible to everyone who can view the gallery.
- Check that [personal albums are turned on](../running/turn-on-personal-albums.md). While they're off, nobody can see imported personal albums.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.
:::

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo Media Gallery**, select **Invision Community Gallery 4.x**, then select **Continue...**.
3. Enter the old database's **MySQL server**, **MySQL database name**, **MySQL username**, **MySQL password** and **MySQL port**. Fill in **MySQL table prefix** if `conf_global.php` has one.
4. In **Path to Invision Community root**, enter the full path of the folder that contains `uploads`.
5. In **Forum import log**, enter the name of the log table from the forum import, then select **Continue...**.
6. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your gallery is empty. It's then selected by default. It keeps the old ID numbers, but deletes **Example category**, the one the Media Gallery is installed with. If you use that category, make sure **Retain content IDs** is clear.
7. Leave **Import log table name** as it is, then select **Continue...**.
8. The next page says "No step configuration necessary." Select **Continue...**.
9. Select **Start import**, and keep the browser window open. For a large gallery, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, select **Finalize import**.
11. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
12. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported media.
13. [Set the permissions](../running/set-category-permissions.md) of any category that not everyone should see, then open the board again.

## Check that it worked

Compare the numbers from **Import totals** with the old gallery. A lower number for **Media items** means that files were missing from `uploads`, or that their type isn't allowed.

Then open the gallery. Some things are arranged differently:

- A private or restricted album becomes a [personal album](../concepts/album-privacy.md), outside any category. A restricted one is shared with the same members as before.
- Images that were directly in a category that also allows albums are put in an album named after the member who added them.
- Images that were hidden become [soft-deleted](../../../concepts/content/soft-and-permanent-deletion.md): out of sight, but a moderator can [restore them](../moderating/delete-and-restore-media.md). Images that were waiting for approval still are.

Videos and audio are copied without being converted, so play a few to check them.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old gallery isn't changed, so you can import it again.

## Related

- [Media Gallery imports](./index.md): what every gallery import has in common
- [Set media category permissions](../running/set-category-permissions.md)
- [Album privacy](../concepts/album-privacy.md)
- [An import stops or fails](../../importers/import-fails.md)
