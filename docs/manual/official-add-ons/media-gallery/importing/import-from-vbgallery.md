---
title: Import from Photopost vBGallery
description: Bring categories, albums, fields, media, ratings, comments and tags over from vBGallery for vBulletin.
type: how-to
covers:
  - acp-task:XFMG:import-vbgallery
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

Photopost vBGallery is a gallery add-on for vBulletin. If you've moved a vBulletin forum to XenForo, you can bring its vBGallery into the [XenForo Media Gallery](../index.md). An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this, after importing the forum itself.

The import copies [categories](../concepts/categories.md), [albums](../concepts/albums.md), custom fields, images, ratings, comments and tags. Only GIF, JPEG and PNG images are copied, not videos or other files. Category permissions aren't copied.

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Import the old forum's members first, with the [importer for your vBulletin version](../../importers/sources/index.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes. The gallery import uses it to match old members to new ones.
- Have the vBulletin database's details. They're in vBulletin's `includes/config.php` file. vBGallery uses the same database.
- vBGallery's files folder, or a complete copy, must be on your board's server. Have its full path.
- Note how many comments the old gallery has. The import can miss some, as [Check that it worked](#check-that-it-worked) explains.
- [Close the board](../../../running/system/logs-and-maintenance/close-the-board.md) while you import. Until you set permissions, a category that was private may be visible to everyone who can view the gallery.
- Check that [personal albums are turned on](../running/turn-on-personal-albums.md). While they're off, nobody can see imported personal albums.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.
:::

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo Media Gallery**, select **Photopost vBGallery for vBulletin**, then select **Continue...**.
3. Enter vBulletin's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**. Fill in **MySQL table prefix** and **Force character set** if `config.php` sets them.
4. In **Forum import log**, enter the name of the log table from the forum import, then select **Continue...**.
5. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your gallery is empty. It's then selected by default. It keeps the old ID numbers, but deletes **Example category**, the one the Media Gallery is installed with. If you use that category, make sure **Retain content IDs** is clear.
6. Leave **Import log table name** as it is, then select **Continue...**.
7. In **Path to files directory**, check the path, which comes from vBGallery's own settings. Change it if you copied the files somewhere else. Then select **Continue...**.
8. Select **Start import**, and keep the browser window open. For a large gallery, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
9. When the **Finalize import** page opens, select **Finalize import**.
10. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
11. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported media.
12. [Set the permissions](../running/set-category-permissions.md) of any category that not everyone should see, then open the board again.

## Check that it worked

Open the gallery and check that a few images open and show the right member. Then compare the numbers from **Import totals** with the old gallery:

- **Comments** may be too low. XenForo 2.3 copies vBGallery comments only up to the ID number of the last comment in vBulletin's own albums, which are a different feature. If nobody ever commented on those albums, no vBGallery comments are copied. If you're missing comments, keep the old database and [contact XenForo support](../../../account/customer-area/contact-support.md).
- Ratings and comments are left out if the member who left them isn't on your board. Comments that weren't visible are left out too.
- **Media items** is lower if files were missing or weren't GIF, JPEG or PNG images.

Imported ratings are dated the day of the import. vBGallery's member categories become a category with one album for each member. Members' other albums become [personal albums](../concepts/albums.md), and any that other people couldn't view become private. Each custom field is turned on for every imported category.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old gallery isn't changed, so you can import it again.

## Related

- [Media Gallery imports](./index.md): what every gallery import has in common
- [Import vBulletin albums](./import-vbulletin-albums.md): the albums built into vBulletin, a separate import
- [Set media category permissions](../running/set-category-permissions.md)
- [Create custom media fields](../running/create-media-fields.md): change which categories use a field
- [An import stops or fails](../../importers/import-fails.md)
