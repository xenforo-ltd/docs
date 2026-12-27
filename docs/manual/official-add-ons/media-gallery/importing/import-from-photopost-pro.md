---
title: Import from Photopost Pro
description: Import a Photopost Pro 8.x gallery and link its photos, ratings and comments to the right members of your board.
type: how-to
covers:
  - acp-task:XFMG:import-photopost-pro
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 4
---

Photopost Pro is separate gallery software that can share its member accounts with a forum. If you have a Photopost Pro 8.x gallery, you can copy its [categories](../concepts/categories.md), [albums](../concepts/albums.md), files, ratings, comments and tags into the [XenForo Media Gallery](../index.md). An administrator with the **Import data** [admin permission](../../../concepts/groups-and-permissions/administrators.md) does this.

:::warning
If Photopost had its own accounts, not shared with a forum, contact [XenForo support](../../../account/customer-area/contact-support.md) before you import. The import form has a choice for this, **Internal**, which offers to match accounts by username and email address. In XenForo 2.3 it doesn't: nothing is linked to a member, ratings and comments are left out, and the import can stop with an error as it starts.
:::

## Before you start

- [Back up your board](../../../installing/back-up-and-move/back-up.md) first, both the database and the files.
- Find out which forum Photopost shared its accounts with, because the import needs it to match members:
  - **Other forum software**: import that forum first, with its [importer](../../importers/sources/index.md), and [finalize that import](../../importers/finalize-an-import.md). Write down its [**Import log table**](../../importers/import-log-table.md), shown when it finishes.
  - **This XenForo board**: there's nothing to import first.
  - **Another XenForo board**: [import that board](../../importers/sources/import-from-xenforo.md) first, and write down its **Import log table**.
- Have Photopost's database details. They're in its `config-inc.php` file.
- Photopost's files folder, or a complete copy, must be on your board's server. Have its full path.
- Only file types your gallery allows are copied. Add any that are missing to **Allowed image extensions**, **Allowed video extensions** or **Allowed audio extensions**, in **Setup > Options > XenForo Media Gallery**.
- [Close the board](../../../running/system/logs-and-maintenance/close-the-board.md) while you import. Category permissions aren't copied, so a category that was private may be visible to everyone who can view the gallery.
- Check that [personal albums are turned on](../running/turn-on-personal-albums.md). While they're off, nobody can see imported personal albums.

:::note[XenForo Cloud]
On XenForo Cloud, [contact XenForo support](../../../account/customer-area/contact-support.md) before you plan the import.
:::

## Steps

1. In the admin control panel, go to **Tools > Data maintenance > Import data**.
2. In **Import from**, under **Import target: XenForo Media Gallery**, select **Photopost Pro 8.x**, then select **Continue...**.
3. Enter Photopost's **MySQL server**, **MySQL port**, **MySQL username**, **MySQL password** and **MySQL database name**. Fill in **MySQL table prefix** and **Force character set** if `config-inc.php` sets them.
4. In **Photopost integration source**, choose where the accounts came from:
   - **Forum integration**, for other forum software. Enter the name of the log table from the forum import.
   - **XenForo integration**, for XenForo. If it was another board, enter the log table's name. Leave it empty only if Photopost used this board's own accounts. Otherwise photos are credited to the wrong people.
5. Select **Continue...**.
6. On the next page, leave everything under **Data to import** selected. **Retain content IDs** is available only while your gallery is empty. It's then selected by default. It keeps the old ID numbers, but deletes **Example category**, the one the Media Gallery is installed with. If you use that category, make sure **Retain content IDs** is clear.
7. Leave **Import log table name** as it is, then select **Continue...**.
8. In **Path to files directory**, check the path, which comes from Photopost's own settings. Change it if you copied the files somewhere else. Then select **Continue...**.
9. Select **Start import**, and keep the browser window open. For a large gallery, you can [run it from the command line](../../importers/run-an-import-from-the-command-line.md) instead.
10. When the **Finalize import** page opens, select **Finalize import**.
11. On the **Import complete!** page, note the numbers under **Import totals**, then select **Complete import**.
12. [Rebuild the search index](../../../running/system/logs-and-maintenance/rebuild-the-search-index.md), so that searches find the imported media.
13. [Set the permissions](../running/set-category-permissions.md) of any category that not everyone should see, then open the board again.

## Check that it worked

Open the gallery and check that a few photos show the right member. Then compare the numbers from **Import totals** with the old gallery. Some differences are expected:

- Ratings and comments are copied only if the member who left them is on your board. Comments that weren't approved are left out.
- Files that were missing, or whose type isn't allowed, are left out.
- Photopost rates out of 10 and XenForo out of 5, so each rating is halved.

Photopost's member galleries become a category with one album for each member. Other albums become [personal albums](../concepts/albums.md), private if they were private before. Videos and audio are copied without being converted, so play a few to check them.

## Undo the change

There's no button that removes an import. [Restore the backup](../../../installing/back-up-and-move/restore.md) you made before you started, which also loses anything posted since. The old gallery isn't changed, so you can import it again.

## Related

- [Media Gallery imports](./index.md): what every gallery import has in common
- [Set media category permissions](../running/set-category-permissions.md)
- [Turn on personal albums](../running/turn-on-personal-albums.md): imported personal albums are hidden while this is off
- [An import stops or fails](../../importers/import-fails.md)
