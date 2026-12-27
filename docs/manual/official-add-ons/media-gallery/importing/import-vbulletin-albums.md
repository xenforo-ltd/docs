---
title: Import vBulletin albums
description: Bring over albums, pictures and comments from vBulletin 3.8 or 4.2 albums.
type: how-to
covers:
  - acp-task:XFMG:import-vbulletin-albums
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

vBulletin 3.8 and 4.2 let members keep picture albums on their profiles. If you've moved a vBulletin forum to XenForo, you can turn those albums into [personal albums](../concepts/albums.md) in the [XenForo Media Gallery](../index.md), with their pictures and comments. An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this, after importing the forum itself.

Only GIF, JPEG and PNG pictures are copied, and only those that were visible, not ones waiting for approval. If you used the vBGallery add-on, [import that separately](./import-from-vbgallery.md).

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Import the old forum's members first, with [Import from vBulletin 3](../../importers/sources/import-from-vbulletin-3.md) or [Import from vBulletin 4](../../importers/sources/import-from-vbulletin-4.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes. The gallery import uses it to match old members to new ones.
- Have the vBulletin database's details. They're in vBulletin's `includes/config.php` file.
- If vBulletin kept its pictures as files, not in the database, that folder or a complete copy must be on your board's server. Have its full path.
- Check that [personal albums are turned on](../running/turn-on-personal-albums.md). While they're off, nobody can see the imported albums.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.
:::

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo Media Gallery**, select **vBulletin Albums 3.8** or **vBulletin Albums 4.2**, then select **Continue...**.
3. Enter vBulletin's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**. Fill in **MySQL table prefix** and **Force character set** if `config.php` sets them.
4. In **Forum import log**, enter the name of the log table from the forum import, then select **Continue...**.
5. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your gallery is empty. It's then selected by default. It keeps the old ID numbers, but deletes **Example category**, the one the Media Gallery is installed with. If you use that category, make sure **Retain content IDs** is clear.
6. Leave **Import log table name** as it is, then select **Continue...**.
7. On the next page, if you see **Path to attachments directory**, check the path, which comes from vBulletin's own settings, and change it if you copied the files somewhere else. If the pictures are in the database, the page says "No step configuration necessary." instead. Then select **Continue...**.
8. Select **Start import**, and keep the browser window open. For a large gallery, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
9. When the **Finalize import** page opens, select **Finalize import**.
10. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
11. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported media.

## Check that it worked

Open a few imported albums and check that the pictures open and show the right member. Public albums stay public. All others become private, so only their owner, and staff who can bypass [album privacy](../concepts/album-privacy.md), can see them.

Then compare the numbers from **Import totals** with the old forum. If **Media items** is `0` or much too low, the picture folder is probably wrong.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old gallery isn't changed, so you can import it again.

## Related

- [Media Gallery imports](./index.md): what every gallery import has in common
- [Change who can view or add to an album](../albums/change-album-privacy.md): members can open up a private album again
- [An import stops or fails](../../importers/import-fails.md)
